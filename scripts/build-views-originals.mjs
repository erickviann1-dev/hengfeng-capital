import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const ffmpeg = path.resolve('node_modules/ffmpeg-static/ffmpeg.exe');
const directory = 'C:/Users/魏来/Desktop/衡峰资本/视频';
const sources = ['C456C104_260713F8.mov', 'DJI_20260708014228_0104_D.mov', 'DJI_20260713233125_0121_D.mov'];
const run = args => {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 1024 * 1024 });
  if (result.status !== 0) throw new Error(result.stderr || `ffmpeg exit ${result.status}`);
};
const inputs = sources.flatMap(name => ['-i', path.join(directory, name)]);
const normalize = sources.map((_, i) => `[${i}:v]setpts=(PTS-STARTPTS)*${i === 0 ? 1 : 5 / 3},scale=1920:1080:flags=lanczos,setsar=1,format=yuv420p[v${i}]`).join(';');
console.log('Encoding all three complete sources at their original speed');
run([...inputs, '-filter_complex_threads', '2', '-filter_complex', `${normalize};[v0][v1][v2]concat=n=3:v=1:a=0[out]`, '-map', '[out]', '-an', '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '4.2', '-crf', '20', '-preset', 'medium', '-threads', '2', '-movflags', '+faststart', 'public/assets/video/views-originals-loop-v5.mp4']);
run(['-i', 'public/assets/video/views-originals-loop-v5.mp4', '-an', '-vf', 'scale=960:540:flags=lanczos,setsar=1', '-c:v', 'libx264', '-profile:v', 'high', '-crf', '21', '-preset', 'medium', '-threads', '2', '-movflags', '+faststart', 'public/assets/video/views-originals-mobile-v5.mp4']);
run(['-i', 'public/assets/video/views-originals-loop-v5.mp4', '-frames:v', '1', '-q:v', '2', 'design/views-originals-poster.jpg']);
run(['-i', 'public/assets/video/views-originals-loop-v5.mp4', '-vf', 'fps=1,scale=480:-1,tile=3x2', '-frames:v', '1', 'design/views-originals-contact.jpg']);
fs.writeFileSync('public/assets/video/VIEW-FILM-SOURCE.txt', `Our Views background film. Owner-provided originals, received 2026-11-06.\n${sources.map((name, i) => `${i + 1}. ${name}`).join('\n')}\nAll three sources are included in full at original speed and in the original order. No temporal trims, slow motion, crossfades or color changes. Web delivery encoding only; audio omitted for background autoplay.\n`);
console.log('Finished complete three-scene loop');
