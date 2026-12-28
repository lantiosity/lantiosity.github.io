import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const url = process.env.SITE_URL || 'http://127.0.0.1:4173/';
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = false;
let audits = 0;
let passedChecks = 0;

async function audit(page, label) {
  audits += 1;
  const result = await new AxeBuilder({ page }).withTags(tags).analyze();
  passedChecks += result.passes.length;
  if (result.violations.length) {
    failed = true;
    console.log(`\n✗ ${label}: ${result.violations.length} violation(s)`);
    for (const violation of result.violations) {
      console.log(`  - [${violation.impact}] ${violation.id}: ${violation.help} (${violation.nodes.length})`);
      for (const node of violation.nodes.slice(0, 6)) {
        console.log(`      ${node.target.join(' ')} :: ${node.failureSummary?.replace(/\n/g, ' ').slice(0, 240)}`);
      }
    }
  } else {
    console.log(`✓ ${label}: 0 violations (${result.passes.length} rules passed)`);
  }
}

try {
  // 桌面：默认状态、各标签切换、FAQ 展开
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await desktop.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await audit(page, '桌面 / 默认');

  for (const [tab, name] of [
    ['#wf-tab-stock', '工作流 / 库存'],
    ['#wf-tab-out', '工作流 / 出库'],
    ['#wf-tab-trace', '工作流 / 追溯'],
    ['#sync-tab-server', '同步 / 团队服务器'],
    ['#start-tab-team', '开始 / 团队服务器'],
    ['#start-tab-docker', '开始 / Docker']
  ]) {
    await page.locator(tab).click();
    await page.waitForTimeout(120);
    await audit(page, `桌面 / ${name}`);
  }

  await page.locator('.faq-item').nth(2).locator('summary').click();
  await page.waitForTimeout(150);
  await audit(page, '桌面 / FAQ 展开');
  await desktop.close();

  // 移动端：默认、菜单展开、切换标签后
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    isMobile: true,
    hasTouch: true
  });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(url, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(400);
  await audit(mobilePage, '手机 / 默认');

  await mobilePage.locator('#nav-toggle').click();
  await mobilePage.waitForTimeout(150);
  await audit(mobilePage, '手机 / 导航菜单展开');
  await mobilePage.keyboard.press('Escape');

  await mobilePage.locator('#sync-tab-server').click();
  await mobilePage.locator('#start-tab-docker').click();
  await mobilePage.waitForTimeout(150);
  await audit(mobilePage, '手机 / 切换标签后');
  await mobile.close();
} finally {
  await browser.close();
}

console.log(`\n共完成 ${audits} 组扫描，累计通过 ${passedChecks} 项规则检查。`);
if (failed) {
  console.error('无障碍审计发现违规项。');
  process.exit(1);
}
console.log('无障碍审计全部通过。');
