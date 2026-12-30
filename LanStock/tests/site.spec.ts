import { expect, test, type Page } from '@playwright/test';

const BASE = 'http://127.0.0.1:4173/';

async function collectPageErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  return errors;
}

async function expectImagesLoaded(page: Page, selector = 'img'): Promise<void> {
  await expect
    .poll(
      async () =>
        page.locator(selector).evaluateAll((images) =>
          images
            .filter((image) => {
              const img = image as HTMLImageElement;
              return img.offsetParent !== null;
            })
            .every((image) => {
              const img = image as HTMLImageElement;
              return img.complete && img.naturalWidth > 0;
            })
        ),
      { timeout: 10_000 }
    )
    .toBe(true);
}

test.describe('LanStock 主页：内容与基础体验', () => {
  test('标题、语言、首屏与内部链接完整可用', async ({ page }) => {
    const errors = await collectPageErrors(page);
    await page.goto('./', { waitUntil: 'networkidle' });

    await expect(page).toHaveTitle(/LanStock/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.locator('h1')).toContainText('把每一颗元件');
    await expect(page.locator('h1')).toContainText('看得见的地方');
    await expect(page.locator('.hero-window img')).toBeVisible();
    await expect(page.getByRole('link', { name: /探索核心工作流/ })).toBeVisible();

    const linkReport = await page.evaluate(() => {
      const ids = new Set([...document.querySelectorAll('[id]')].map((element) => element.id));
      const duplicates = [...document.querySelectorAll('[id]')]
        .map((element) => element.id)
        .filter((id, index, all) => all.indexOf(id) !== index);
      const broken = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
        .map((anchor) => anchor.getAttribute('href') ?? '')
        .filter((href) => href.length > 1 && !ids.has(href.slice(1)));
      const externalWithoutRel = [...document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
        .filter((anchor) => !(anchor.getAttribute('rel') ?? '').includes('noopener'))
        .map((anchor) => anchor.href);
      const imagesWithoutAlt = [...document.querySelectorAll('img')].filter(
        (image) => image.getAttribute('alt') === null
      ).length;
      const githubLinks = [
        ...new Set(
          [...document.querySelectorAll<HTMLAnchorElement>('a[href*="github.com/lantiosity"]')].map(
            (anchor) => anchor.href
          )
        )
      ];
      const homeLinks = [...document.querySelectorAll<HTMLAnchorElement>('a[href="/"]')].map(
        (anchor) => anchor.getAttribute('href')
      );
      return {
        broken: [...new Set(broken)],
        duplicates: [...new Set(duplicates)],
        externalWithoutRel,
        imagesWithoutAlt,
        githubLinks,
        homeLinks,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content')
      };
    });

    expect(linkReport.broken).toEqual([]);
    expect(linkReport.duplicates).toEqual([]);
    expect(linkReport.externalWithoutRel).toEqual([]);
    expect(linkReport.imagesWithoutAlt).toBe(0);
    expect(linkReport.githubLinks).toContain('https://github.com/lantiosity/LanStock');
    expect(
      linkReport.githubLinks.some((href) =>
        /^https:\/\/github\.com\/lantiosity\/LanStock\/releases\/(latest|tag\/[^/]+)$/.test(href)
      )
    ).toBe(true);
    expect(linkReport.githubLinks).toContain('https://github.com/lantiosity/LanStock/releases');
    expect(linkReport.githubLinks).toContain('https://github.com/lantiosity/LanStock/issues');
    expect(linkReport.githubLinks).toContain('https://github.com/lantiosity/lantiosity.github.io/tree/main/LanStock');
    expect(
      linkReport.githubLinks.every(
        (href) =>
          href.startsWith('https://github.com/lantiosity/LanStock') ||
          href === 'https://github.com/lantiosity/lantiosity.github.io/tree/main/LanStock'
      )
    ).toBe(true);
    expect(linkReport.homeLinks.length).toBeGreaterThanOrEqual(2);
    expect(linkReport.canonical).toBe('https://lantiosity.github.io/LanStock/');
    expect(linkReport.ogImage).toBe('https://lantiosity.github.io/LanStock/og-image.png');

    // 逐段滚动以触发懒加载与进入视口动画
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 700) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      await page.waitForTimeout(35);
    }
    await page.waitForTimeout(300);

    await expect
      .poll(() => page.locator('[data-reveal]').evaluateAll((nodes) => nodes.every((node) => node.classList.contains('is-visible'))))
      .toBe(true);
    await expectImagesLoaded(page, '#workflow img, #sync img, #devices img, .hero img, #features img');
    expect(errors).toEqual([]);
  });

  test('导航链接滚动定位正确，滚动时页头切换并高亮当前区块', async ({ page }) => {
    await page.goto('./', { waitUntil: 'networkidle' });

    await page.locator('.site-nav a[href="#features"]').click();
    await page.waitForTimeout(700);
    await expect(page).toHaveURL(/#features$/);
    await expect(page.locator('#site-header')).toHaveClass(/is-scrolled/);
    await expect(page.locator('.site-nav a[href="#features"]')).toHaveClass(/is-active/);

    const geometry = await page.evaluate(() => {
      const header = document.querySelector('.site-header')!.getBoundingClientRect();
      const label = document.querySelector('#features .section-label')!.getBoundingClientRect();
      return { headerBottom: header.bottom, labelTop: label.top };
    });
    expect(geometry.labelTop).toBeGreaterThanOrEqual(geometry.headerBottom);

    await page.locator('#site-header .brand').click();
    await page.waitForTimeout(700);
    await expect(page.locator('#site-header')).not.toHaveClass(/is-scrolled/);
  });
});

test.describe('LanStock 主页：交互组件', () => {
  test('工作流标签页可用鼠标与键盘切换，并加载对应截图', async ({ page }) => {
    await page.goto('./#workflow', { waitUntil: 'networkidle' });
    const tabIn = page.locator('#wf-tab-in');
    const tabStock = page.locator('#wf-tab-stock');
    const tabOut = page.locator('#wf-tab-out');
    const tabTrace = page.locator('#wf-tab-trace');

    await expect(tabIn).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#wf-panel-in')).toBeVisible();

    await tabStock.click();
    await expect(tabStock).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#wf-panel-stock')).toBeVisible();
    await expect(page.locator('#wf-panel-stock h3')).toContainText('都知道自己在哪里');
    await expect(page.locator('#wf-panel-in')).toBeHidden();
    await expectImagesLoaded(page, '#wf-panel-stock img');

    await tabOut.click();
    await expect(page.locator('#wf-panel-out')).toBeVisible();
    await expect(page.locator('#wf-panel-out')).toContainText('缺料分析');
    await expectImagesLoaded(page, '#wf-panel-out img');

    await tabOut.focus();
    await page.keyboard.press('ArrowDown');
    await expect(tabTrace).toHaveAttribute('aria-selected', 'true');
    await expect(tabTrace).toBeFocused();
    await expect(page.locator('#wf-panel-trace')).toBeVisible();
    await expect(page.locator('#wf-panel-trace')).toContainText('撤销出库');

    await page.keyboard.press('Home');
    await expect(tabIn).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#wf-panel-in')).toBeVisible();

    await page.keyboard.press('ArrowLeft');
    await expect(tabTrace).toHaveAttribute('aria-selected', 'true');

    // 再次点击仍正常，且同一时刻只有一个面板可见
    await tabStock.click();
    const visiblePanels = await page.locator('.workflow-panel:visible').count();
    expect(visiblePanels).toBe(1);
  });

  test('同步方式标签页可切换 Git 与团队服务器，图片按需加载', async ({ page }) => {
    await page.goto('./#sync', { waitUntil: 'networkidle' });
    const gitTab = page.locator('#sync-tab-git');
    const serverTab = page.locator('#sync-tab-server');

    await expect(gitTab).toHaveAttribute('aria-selected', 'true');
    await expectImagesLoaded(page, '#sync-panel-git img');
    await expect(page.locator('#sync-panel-git')).toContainText('AES-256-GCM');

    await serverTab.click();
    await expect(serverTab).toHaveAttribute('aria-selected', 'true');
    await expect(gitTab).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#sync-panel-server')).toBeVisible();
    await expect(page.locator('#sync-panel-git')).toBeHidden();
    await expect(page.locator('#sync-panel-server')).toContainText('本地清空，库存还在');
    await expect(page.locator('#sync-panel-server')).toContainText('不启用端到端加密');
    await expectImagesLoaded(page, '#sync-panel-server img');

    await serverTab.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(gitTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#sync-panel-git')).toBeVisible();
    await expect(page.locator('.sync-panel:visible')).toHaveCount(1);
  });

  test('开始使用标签页与复制命令正常工作', async ({ page, context }) => {
    await page.goto('./#start', { waitUntil: 'networkidle' });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(page.url()).origin });
    const copyButton = page.locator('#copy-command');

    await expect(page.locator('.download-bar')).toContainText('v0.1.3');
    await expect(page.locator('.download-bar')).toContainText('预发布版');
    const primaryDownload = page.locator('.download-bar a.btn-primary');
    await expect(primaryDownload).toBeVisible();
    await expect(primaryDownload).toHaveAttribute(
      'href',
      /^https:\/\/github\.com\/lantiosity\/LanStock\/releases\/(latest|tag\/v0\.1\.3)$/
    );
    await expect(page.locator('.download-bar a[href="https://github.com/lantiosity/LanStock"]')).toBeVisible();

    await expect(copyButton).toContainText('复制命令');
    await expect(page.locator('#start-panel-local')).toContainText('pnpm install');
    await expect(page.locator('#start-panel-local')).toContainText('pnpm start');

    await page.locator('#start-tab-team').click();
    await expect(page.locator('#start-panel-team')).toBeVisible();
    await expect(page.locator('#start-panel-team')).toContainText('LANSTOCK_STORAGE_TOKEN');
    await expect(page.locator('#start-panel-team')).toContainText('LANSTOCK_STORAGE_DIR');
    await copyButton.click();
    await expect(copyButton).toContainText('已复制');
    await expect(page.locator('#toast')).toHaveClass(/is-visible/);

    const teamClipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(teamClipboard).toContain('LANSTOCK_STORAGE_TOKEN=');
    expect(teamClipboard).toContain('LANSTOCK_STORAGE_DIR=./data');
    expect(teamClipboard).not.toContain('pnpm install');

    await page.locator('#start-tab-docker').click();
    await expect(page.locator('#start-panel-docker')).toBeVisible();
    await expect(page.locator('#start-panel-docker')).toContainText('docker compose up -d --build');
    await expect(copyButton).toContainText('复制命令');
    await copyButton.click();
    await expect(copyButton).toContainText('已复制');
    const dockerClipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(dockerClipboard).toContain('docker compose up -d --build');
    expect(dockerClipboard).toContain('LANSTOCK_STORAGE_TOKEN=');
  });

  test('GitHub Release 数据可自动更新版本、下载链接与 JSON-LD', async ({ page }) => {
    await page.route('**/release-data.json', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          schema: 1,
          generatedAt: '2026-12-31T00:00:00.000Z',
          projects: {
            lanstock: {
              repo: 'lantiosity/LanStock',
              releasesUrl: 'https://github.com/lantiosity/LanStock/releases',
              checkedAt: '2026-12-31T00:00:00.000Z',
              stable: {
                tag: 'v9.9.9',
                name: 'LanStock 9.9.9',
                url: 'https://github.com/lantiosity/LanStock/releases/tag/v9.9.9',
                publishedAt: '2026-12-31T00:00:00.000Z',
                assets: []
              },
              prerelease: null
            }
          }
        })
      });
    });

    await page.goto('./', { waitUntil: 'networkidle' });
    await expect(page.locator('.release-pill .release-version')).toHaveText('v9.9.9');
    await expect(page.locator('.download-kicker [data-release="stable-version"]')).toHaveText('v9.9.9');
    await expect(page.locator('.hero-chip [data-release="stable-version"]')).toHaveText('v9.9.9');
    await expect(page.locator('.download-bar a.btn-primary')).toHaveAttribute(
      'href',
      'https://github.com/lantiosity/LanStock/releases/tag/v9.9.9'
    );
    await expect(page.locator('.final-actions a.btn-amber')).toHaveAttribute(
      'href',
      'https://github.com/lantiosity/LanStock/releases/tag/v9.9.9'
    );
    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) || '{}');
    expect(jsonLd.softwareVersion).toBe('9.9.9');
    expect(jsonLd.downloadUrl).toBe('https://github.com/lantiosity/LanStock/releases/tag/v9.9.9');
  });

  test('常见问题同一时间只展开一项', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'networkidle' });
    const items = page.locator('.faq-item');
    await expect(items).toHaveCount(7);
    await expect(items.nth(0)).toHaveAttribute('open', '');

    await items.nth(1).locator('summary').click();
    await expect(items.nth(1)).toHaveAttribute('open', '');
    await expect(items.nth(0)).not.toHaveAttribute('open', '');
    await expect(page.locator('.faq-item[open]')).toHaveCount(1);
    await expect(items.nth(1)).toContainText('同步以并集方式合并');

    await items.nth(3).locator('summary').click();
    await expect(page.locator('.faq-item[open]')).toHaveCount(1);
    await expect(items.nth(3)).toContainText('不需要。GitHub 与 GitLab 使用 OAuth 2.0 设备授权流程');

    await items.nth(3).locator('summary').click();
    await expect(page.locator('.faq-item[open]')).toHaveCount(0);

    await items.nth(6).locator('summary').click();
    await expect(items.nth(6)).toHaveAttribute('open', '');
    await expect(page.locator('.faq-item[open]')).toHaveCount(1);
    await expect(items.nth(6)).toContainText('已正式公开');
    await expect(items.nth(6)).toContainText('SHA256SUMS.txt');
  });
});

test.describe('LanStock 主页：响应式', () => {
  test('移动端导航可打开、跳转、点击外部关闭并用 Esc 返回焦点', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('./', { waitUntil: 'networkidle' });

    const toggle = page.locator('#nav-toggle');
    const menu = page.locator('#mobile-menu');
    await expect(page.locator('.site-nav')).toBeHidden();
    await expect(toggle).toBeVisible();
    await expect(menu).toBeHidden();

    await toggle.click();
    await expect(menu).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('body')).toHaveClass(/nav-open/);

    await menu.locator('a[href="#features"]').click();
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#features$/);
    await expect(page.locator('#features')).toBeInViewport();

    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(page.locator('body')).not.toHaveClass(/nav-open/);

    await toggle.click();
    await page.mouse.click(5, 400);
    await expect(menu).toBeHidden();
  });

  for (const width of [1440, 1024, 768, 390, 320]) {
    test(`视口 ${width}px 无横向溢出且关键文案未被裁切`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('./', { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);

      const layout = await page.evaluate(() => {
        const clippedText = [...document.querySelectorAll<HTMLElement>('h1, h2, h3, p, a, button, summary, dt, dd')]
          .filter((element) => {
            const style = getComputedStyle(element);
            if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
            if (element.closest('[hidden], .hero-visual, .sync-visual, .device-stage, .seal-art, .vault-card, .scan-art, .bom-art, .search-art, .trace-art, .backup-art, .orbit-tag, .float-card, .shot-label, .ledger-board, .terminal-window'))
              return false;
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && (rect.right > window.innerWidth + 1.5 || rect.left < -1.5);
          })
          .map((element) => `${element.tagName}.${String(element.className).slice(0, 30)}: ${(element.textContent ?? '').trim().slice(0, 30)}`);
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          clippedText
        };
      });

      expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);
      expect(layout.clippedText).toEqual([]);
    });
  }
});
