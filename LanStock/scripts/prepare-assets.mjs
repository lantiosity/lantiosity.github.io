import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceRoot = process.env.LANSTOCK_SOURCE
  ? path.resolve(process.env.LANSTOCK_SOURCE)
  : await (async () => {
      const local = path.resolve(root, '..', '01_LanStock_261228');
      const siblingProject = path.resolve(root, '..', '..', 'Multiplatform', '01_LanStock_261228');
      for (const candidate of [local, siblingProject]) {
        try {
          await fs.access(path.join(candidate, 'docs', 'screenshots'));
          return candidate;
        } catch {
          // try the next candidate
        }
      }
      return local;
    })();
const shotDir = path.join(sourceRoot, 'docs', 'screenshots');
const outDir = path.join(root, 'public', 'images');
const brandDir = path.join(root, 'public');

await fs.mkdir(outDir, { recursive: true });
await fs.mkdir(path.join(root, 'public', 'brand'), { recursive: true });

/** 主页使用的界面截图；bom 截图仅保留核心配料区域。 */
const screenshots = [
  ['dashboard.png', 'dashboard.webp', { width: 1440, height: 1000 }],
  ['inventory.png', 'inventory.webp', { width: 1440, height: 1000 }],
  ['lcsc-search.png', 'lcsc-search.webp', { width: 1440, height: 1000 }],
  ['bom-outbound.png', 'bom-outbound.webp', { width: 1440, height: 1040, top: 190 }],
  ['oauth-login.png', 'oauth-login.webp', { width: 1440, height: 1000 }],
  ['team-server.png', 'team-server.webp', { width: 1440, height: 1000 }],
  ['windows-desktop.png', 'windows-desktop.webp', { width: 1424, height: 901 }],
  ['mobile-dashboard.png', 'mobile-dashboard.webp', { width: 780, height: 1688 }],
  ['mobile-inventory.png', 'mobile-inventory.webp', { width: 780, height: 1688 }]
];

for (const [input, output, crop] of screenshots) {
  const src = path.join(shotDir, input);
  await fs.access(src);
  let pipeline = sharp(src);
  if (crop.top) {
    pipeline = pipeline.extract({ left: 0, top: crop.top, width: crop.width, height: crop.height });
  } else {
    pipeline = pipeline.resize({ width: crop.width, height: crop.height, fit: 'inside', withoutEnlargement: true });
  }
  const info = await pipeline.webp({ quality: 84, effort: 5, smartSubsample: true }).toFile(path.join(outDir, output));
  console.log(`${output.padEnd(26)} ${String(info.width).padStart(4)}x${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(0).padStart(4)} KB`);
}

/** 响应式小图：桌面截图生成 720w，移动端截图生成 480w。 */
for (const [input, output, crop] of screenshots) {
  if (!/\.webp$/.test(output)) continue;
  const isMobileShot = crop.width <= 800;
  const targetWidth = isMobileShot ? 480 : 720;
  const base = path.parse(output);
  const variant = `${base.name}-${targetWidth}.webp`;
  let pipeline = sharp(path.join(shotDir, input));
  if (crop.top) {
    pipeline = pipeline.extract({ left: 0, top: crop.top, width: crop.width, height: crop.height });
  }
  const info = await pipeline
    .resize({ width: targetWidth, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5, smartSubsample: true })
    .toFile(path.join(outDir, variant));
  console.log(`${variant.padEnd(26)} ${String(info.width).padStart(4)}x${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(0).padStart(4)} KB`);
}

/** 品牌图标（来自 LanStock 项目本身） */
const brandFiles = [
  [path.join(sourceRoot, 'public', 'favicon.svg'), path.join(brandDir, 'favicon.svg')],
  [path.join(sourceRoot, 'public', 'icons', 'icon-192.png'), path.join(brandDir, 'icon-192.png')],
  [path.join(sourceRoot, 'public', 'icons', 'icon-512.png'), path.join(brandDir, 'icon-512.png')],
  [path.join(sourceRoot, 'public', 'apple-touch-icon.png'), path.join(brandDir, 'apple-touch-icon.png')]
];
for (const [from, to] of brandFiles) {
  await fs.copyFile(from, to);
  console.log(`copied ${path.relative(root, to)}`);
}
