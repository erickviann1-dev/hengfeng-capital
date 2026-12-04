import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ffmpeg = path.resolve('node_modules/ffmpeg-static/ffmpeg.exe');
const directory = 'C:/Users/魏来/Desktop/衡峰资本/视频';
const sources = ['A003C0033_260712_GX5L03.mov', 'DJI_20260708014228_0104_D.mov'];
const masters = sources.map((_, i) => `design/views-source-${i + 1}-slow.mp4`);
function run(args) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 1024 * 1024 });
  if (result.status !== 0) throw new Error(result.stderr || `ffmpeg exit ${result.status}`);
}
for (const [i, name] of sources.entries()) {
  const input = path.join(directory, name);
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', input], { encoding: 'utf8' }).stderr;
  const match = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!match) throw new Error(`Missing duration: ${name}`);
  const duration = +match[1] * 3600 + +match[2] * 60 + +match[3];
  console.log(`Preparing ${name}: ${duration}s original, 5.6s slow edit`);
  run(['-i', input, '-an', '-vf', `scale=1920:1080:flags=lanczos,setsar=1,setpts=${5.6 / duration}*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,eq=contrast=1.12:brightness=0.012:saturation=0.8,format=yuv420p,tpad=stop_mode=clone:stop_duration=1,trim=duration=5.6,setpts=PTS-STARTPTS`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-threads', '2', '-filter_threads', '2', '-movflags', '+faststart', masters[i]]);
}
fs.mkdirSync('public/assets/video', { recursive: true });
console.log('Joining both scenes with circular crossfades');
run(['-i', masters[0], '-i', masters[1], '-i', masters[0], '-filter_complex_threads', '2', '-filter_complex', '[0:v][1:v]xfade=transition=fade:duration=0.6:offset=5.0[ab];[2:v]trim=duration=0.6,setpts=PTS-STARTPTS[head];[ab][head]xfade=transition=fade:duration=0.6:offset=10.0,trim=start=0.6:end=10.6,setpts=PTS-STARTPTS,crop=1920:800:0:140,format=yuv420p[out]', '-map', '[out]', '-an', '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '4.1', '-crf', '20', '-preset', 'medium', '-threads', '2', '-movflags', '+faststart', 'public/assets/video/views-coast-loop-v1.mp4']);
run(['-i', 'public/assets/video/views-coast-loop-v1.mp4', '-an', '-vf', 'crop=1066:800,scale=960:720:flags=lanczos,setsar=1', '-c:v', 'libx264', '-profile:v', 'high', '-crf', '21', '-preset', 'medium', '-threads', '2', '-movflags', '+faststart', 'public/assets/video/views-coast-mobile-v1.mp4']);
run(['-i', 'public/assets/video/views-coast-loop-v1.mp4', '-frames:v', '1', '-q:v', '2', 'design/views-film-poster.jpg']);
run(['-i', 'public/assets/video/views-coast-loop-v1.mp4', '-vf', 'fps=1/2.5,scale=480:-1,tile=2x2', '-frames:v', '1', 'design/views-film-contact.jpg']);
fs.writeFileSync('public/assets/video/VIEW-FILM-SOURCE.txt', `Our Views decorative film. Owner-provided originals, received 2026-11-06.\n1. ${sources[0]} — coastal sunset, slow-motion edit.\n2. ${sources[1]} — aerial waves, slow-motion edit.\nEach scene occupies approximately five seconds including transitions; continuous 10-second circular edit. Audio removed.\n`);
console.log(JSON.stringify(['views-coast-loop-v1.mp4', 'views-coast-mobile-v1.mp4'].map(name => ({ name, bytes: fs.statSync('public/assets/video/' + name).size }))));
