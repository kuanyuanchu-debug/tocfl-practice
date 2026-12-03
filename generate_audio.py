import asyncio, json, re, pathlib, tempfile, subprocess
import edge_tts

async def main():
    p=pathlib.Path('index.html')
    s=p.read_text(encoding='utf-8')
    bank=json.JSONDecoder().raw_decode(re.search(r'(?:var|const|let)\s+bank\s*=\s*',s) and s[re.search(r'(?:var|const|let)\s+bank\s*=\s*',s).end():])[0]
    questions=[q for q in bank if q.get('audio')]
    assert questions
    with tempfile.TemporaryDirectory() as tmp:
        root=pathlib.Path(tmp)
        pathlib.Path("audio").mkdir(exist_ok=True)
        for q in questions:
            try:
                await generate(q, root)
            except Exception as e:
                print(f"FAILED {q['id']}: {e}", flush=True)

async def generate(q, root):
            parts=re.split(r'([男女][：:])',q['audio'])
            voice='zh-TW-HsiaoChenNeural'; clips=[]
            for part in parts:
                if re.fullmatch(r'[男女][：:]',part):
                    voice='zh-TW-YunJheNeural' if part[0]=='男' else 'zh-TW-HsiaoChenNeural'; continue
                if not re.search(r"[\w]",part): continue
                clip=root/f'{q["id"]}-{len(clips)}.mp3'
                for attempt in range(5):
                    try:
                        await edge_tts.Communicate(part.strip(),voice,rate='-10%').save(str(clip)); break
                    except Exception:
                        if attempt==4: raise
                        await asyncio.sleep(min(60, 5*2**attempt))
                clips.append(clip)
            args=['ffmpeg','-v','error','-y']
            for clip in clips: args+=['-i',str(clip)]
            filters=';'.join(f'[{i}:a]aresample=24000,aformat=channel_layouts=mono,apad=pad_dur=0.35[a{i}]' for i in range(len(clips)))+';'+''.join(f'[a{i}]' for i in range(len(clips)))+f'concat=n={len(clips)}:v=0:a=1[out]'
            dest=root/f'{q["id"]}.mp3'
            subprocess.run(args+['-filter_complex',filters,'-map','[out]','-codec:a','libmp3lame','-b:a','64k',str(dest)],check=True)
            subprocess.run(['ffmpeg','-v','error','-i',str(dest),'-f','null','-'],check=True)
            print(q['id'],flush=True)
            (pathlib.Path('audio')/f'{q["id"]}.mp3').write_bytes(dest.read_bytes())
asyncio.run(main())
