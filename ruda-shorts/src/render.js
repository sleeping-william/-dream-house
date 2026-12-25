// 사용법:
//   node render.js stills ep01 [ep02 ...]   장면별 미리보기 이미지
//   node render.js video  ep01 [ep02 ...]   MP4 영상 (음악 포함)
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { EPISODES } = require('./episodes.js');

const FPS = 30;
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'videos');
const PREVIEW = path.join(ROOT, 'preview');

async function openStage(browser, id) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'stage.html'));
  const total = await page.evaluate((i) => window.setup(i), id);
  // 모든 장면의 글자를 한 번씩 그려서 한글 폰트 조각을 미리 불러오기
  const ep = EPISODES.find((e) => e.id === id);
  for (const sc of ep.scenes) {
    await page.evaluate((t) => window.render(t), sc.t + sc.d * 0.9);
    await page.evaluate(() => document.fonts.ready);
  }
  await page.waitForTimeout(300);
  return { page, total };
}

async function stills(browser, id) {
  const { page } = await openStage(browser, id);
  fs.mkdirSync(PREVIEW, { recursive: true });
  const ep = EPISODES.find((e) => e.id === id);
  let k = 0;
  for (const sc of ep.scenes) {
    const t = sc.t + Math.min(sc.d - 0.4, 3.4);
    await page.evaluate((x) => window.render(x), t);
    await page.screenshot({ path: path.join(PREVIEW, `${id}-${++k}-${sc.kind}.jpg`), type: 'jpeg', quality: 85 });
  }
  await page.close();
}

async function video(browser, id) {
  const { page, total } = await openStage(browser, id);
  fs.mkdirSync(OUT, { recursive: true });
  const ep = EPISODES.find((e) => e.id === id);
  const wav = path.join(OUT, `.${id}.wav`);
  execFileSync('python3', ['-I', path.join(__dirname, 'music.py'), wav, String(total), id]);
  const mp4 = path.join(OUT, `${ep.date}_${id}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', wav,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4]);
  ff.stderr.on('data', (d) => process.stderr.write(d));
  const frames = Math.round(total * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate((x) => window.render(x), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  fs.unlinkSync(wav);
  await page.close();
  console.log('done', mp4);
}

(async () => {
  const [mode, ...ids] = process.argv.slice(2);
  const list = ids.length ? ids : EPISODES.map((e) => e.id);
  const browser = await chromium.launch();
  for (const id of list) {
    if (mode === 'stills') await stills(browser, id);
    else await video(browser, id);
  }
  await browser.close();
})();
