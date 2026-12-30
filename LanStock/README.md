# LanStock 产品主页

[LanStock](https://lantiosity.github.io/LanStock/) 的公开产品主页，介绍这款**本地优先、多端同步的电子元器件库存管理软件**：从立创订单与包装扫码入库、BOM 配料出库，到 Git 端到端加密同步与团队服务器集中存储。LanStock 现已正式公开源码与安装包。

主页现作为子站点托管在个人主页仓库 `lantiosity.github.io` 的 `LanStock/` 目录中，访问地址为 `/LanStock/`。页头与页脚都提供“返回主页”入口，可回到个人主页；全站文本不可选中，鼠标点击不保留焦点环，键盘焦点环保持可见。

- **在线访问**：<https://lantiosity.github.io/LanStock/>
- **官方仓库**：<https://github.com/lantiosity/LanStock>
- **安装包下载**：<https://github.com/lantiosity/LanStock/releases>
- **主页源码**：<https://github.com/lantiosity/lantiosity.github.io/tree/main/LanStock>
- **上级仓库**：<https://github.com/lantiosity/lantiosity.github.io>
- **问题反馈**：<https://github.com/lantiosity/LanStock/issues>

> **仓库说明**：LanStock 产品主页由根仓库 `lantiosity.github.io` 的 `LanStock/` 目录维护，并由根仓库 `.github/workflows/pages.yml` 统一构建发布到 `https://lantiosity.github.io/LanStock/`。LanStock 软件本身的源码、文档与 Release 位于独立官方仓库 [lantiosity/LanStock](https://github.com/lantiosity/LanStock)。

> **版本状态**：静态回退快照以最新稳定版 **v0.1.3** 为主，提供 Windows / Linux / Android 安装包；**v0.2.0-rc.1** 为预发布版，可提前体验立创资料与价格补全、应用内更新等新功能。线上版本号、下载链接与 JSON-LD 自动读取根目录发布的 `/release-data.json`，最新值以 GitHub Releases 为准。下载时请从官方 Releases 获取并核对 `SHA256SUMS.txt`。

![LanStock 产品主页桌面端预览](docs/preview-desktop.jpg)

![LanStock 产品主页手机端预览](docs/preview-mobile.jpg)

## 页面内容

| 区块 | 内容 |
| --- | --- |
| 首屏 | 品牌主张、产品界面实拍、关键数字、版本与公开状态（由 Release 清单自动绑定） |
| 工作流 | 入库 / 库存 / 出库 / 追溯四个可切换场景 |
| 核心能力 | 立创小包扫码、BOM 配料、全局搜索、可审计冲正、多格式备份 |
| 多端与协作 | Git 端到端加密同步（AES-256-GCM、OAuth 设备授权）与团队服务器（自托管、本地缓存）两种方式 |
| 多端体验 | Windows / Linux / Android / Web & PWA 展示与平台说明 |
| 数据与安全 | 数据存放、加密位置、OAuth 权限与团队存储安全边界 |
| 开始使用 | GitHub Releases 下载入口、官方源码入口，以及本地启动、团队服务器、Docker 三种命令片段 |
| 常见问题 | 下载与源码、数据归属、合并规则、团队部署、OAuth、平台范围、立创数据说明 |

## 设计与技术

- **纯静态站点**：Vite 8 + TypeScript 7，无运行时框架；图标使用 Lucide（构建时按需打包），交互使用原生 DOM API；运行时只额外请求同源的 `/release-data.json`，失败时保留静态回退。
- **品牌视觉**：沿用 LanStock 的松柏绿、琥珀橙与纸张质感；标题使用思源宋体，拉丁文字与数字使用 Manrope，代码使用 JetBrains Mono。
- **真实素材**：界面截图来自 LanStock 官方仓库 `docs/screenshots`，统一转为 WebP 并提供 720w / 480w 响应式小图；品牌图标来自产品本身。
- **自托管字体**：全部字体随站点打包，不请求第三方 CDN。中文标题字体通过 `scripts/subset-font.py` 裁剪为页面所需字符（当前约 203 KB）。
- **文本与焦点**：全局 `user-select: none`（含 `-webkit-` 前缀），表单输入与可编辑区域保留可选中性；鼠标与触屏点击不显示焦点环，键盘 Tab 焦点环保持可见。
- **返回主页**：页头 `.nav-home` 与页脚 `.footer-home` 均指向 `/`，移动端保留页头入口。
- **可访问性**：语义化结构、跳至主内容链接、可见焦点、标签页完整键盘操作、`aria-*` 状态同步、`prefers-reduced-motion` 适配；11 组 axe 扫描（539 项规则检查）全部通过。
- **点击反馈**：鼠标与触屏点击不保留 focus outline，并关闭系统 tap highlight；键盘操作仍保留可见焦点环。
- **SEO 与分享**：中文元数据、canonical、Open Graph / Twitter 卡片、JSON-LD、`sitemap.xml`、`robots.txt` 与 `site.webmanifest`；社交分享图由 `scripts/generate-og.mjs` 生成（1200×630）。
- **响应式**：为 320 / 390 / 768 / 1024 / 1440 px 等视口设计，移动端提供全屏下拉导航、单列卡片与触控友好的标签切换。

## 本地开发

环境：Node.js 22+、pnpm 10+；端到端测试与无障碍脚本使用本机已安装的 Chrome。以下命令均在本目录（仓库根目录下的 `LanStock/`）执行：

```powershell
pnpm install
pnpm dev          # 本地开发：http://127.0.0.1:5173
pnpm run build    # 类型检查并生成 dist/
pnpm run preview  # 预览生产构建：http://127.0.0.1:4173
```

构建配置中 `base: './'`，生成的资源全部使用相对路径，因此可以直接部署在 `/LanStock/` 子路径下。

页面运行时会请求站点根目录的 `/release-data.json`（开发/独立预览时相对当前页面为 `../release-data.json`）。单独执行 `pnpm run preview` 时通常没有这份清单，页面会保留静态回退版本与链接；要联调整合站点与自动更新，请按根 README 的“版本自动追踪”与“本地预览”说明，从仓库根提供 `release-data.json` 后访问 `/LanStock/`。

## 验证

先构建并保持 `pnpm run preview` 运行，再执行：

```bash
pnpm exec playwright test     # 13 项端到端场景：导航、标签页、复制、下载与仓库链接、Release 自动绑定、FAQ、移动菜单、横向溢出
pnpm run test:a11y            # 11 组 axe 扫描（WCAG 2.2 A/AA 与 best-practice）
```

`pnpm run test:e2e` 会先自动构建再执行 Playwright。对已部署的站点执行线上验证时，可指定 `SITE_URL`：

```powershell
$env:SITE_URL = 'https://lantiosity.github.io/LanStock/'
pnpm exec playwright test
pnpm run test:a11y
```

## 更新素材

主页的界面截图与品牌图标取自相邻的 LanStock 源码仓库。脚本会依次尝试 `../01_LanStock_261228` 与 `../../Multiplatform/01_LanStock_261228`，也可以用 `LANSTOCK_SOURCE` 指定路径：

```powershell
$env:LANSTOCK_SOURCE = 'F:\Project\Multiplatform\01_LanStock_261228'
pnpm run assets
```

该命令会生成全尺寸 WebP、720w / 480w 小图，并复制 favicon 与 PWA 图标。若修改了页面中文文案或 `src/release-sync.ts` 中的状态文案，请重新生成思源宋体子集：

```bash
pip install fonttools brotli
python scripts/subset-font.py
```

修改首屏或分享文案后，可重新生成社交分享图：

```powershell
pnpm run og
```

## 目录结构

```text
LanStock/
├─ index.html                     # 单页内容与语义结构
├─ public/
│  ├─ images/                     # 产品截图（WebP）与响应式小图
│  ├─ licenses/                   # 字体 OFL 许可文本
│  ├─ og-image.png                # 1200×630 社交分享图
│  ├─ favicon.svg / icon-*.png    # 品牌图标
│  ├─ site.webmanifest            # PWA 清单
│  └─ robots.txt / sitemap.xml
├─ scripts/
│  ├─ prepare-assets.mjs          # 截图压缩、裁剪与响应式变体
│  ├─ subset-font.py              # 按页面字符裁剪思源宋体
│  ├─ generate-og.mjs             # 生成社交分享图
│  ├─ og-card.html + src/og-card.css
│  └─ audit.mjs                   # axe 无障碍审计
├─ src/
│  ├─ main.ts                     # 导航、标签页、复制、FAQ、滚动显现
│  ├─ release-sync.ts             # 读取 /release-data.json，更新版本、链接与 JSON-LD
│  ├─ assets/                     # 自托管字体（精简子集）
│  └─ styles/                     # base / sections / responsive
├─ tests/site.spec.ts             # Playwright 端到端测试
├─ docs/                          # 桌面端与手机端预览图
└─ vite.config.ts
```

## 部署

由仓库根目录的 `.github/workflows/pages.yml` 统一发布：工作流先准备个人主页与五个产品页的静态文件，再安装本目录的依赖并执行 `pnpm run build`，把 `dist/` 复制到 `_site/LanStock/`；随后 `Sync latest GitHub releases` 步骤使用内置 `GITHUB_TOKEN` 运行 `scripts/fetch-releases.mjs`，将最新清单写到 `_site/release-data.json`（失败时读取仓库根目录的回退清单），最后一次性部署到 GitHub Pages。推送 `main`、在 Actions 页面手动触发，或每 6 小时的定时任务都会重新生成清单；不需要额外密钥或自定义 Secret。

## 内容与素材说明

- 产品能力、边界与安全描述依据 [LanStock 官方仓库](https://github.com/lantiosity/LanStock) 的 README、用户指南与架构说明整理；静态回退以 **v0.1.3** 为最新稳定版，并在下载区与常见问题中说明 **v0.2.0-rc.1** 预发布版；线上版本显示由 `/release-data.json` 自动更新。
- 下载入口统一指向官方 GitHub Releases；页面中的版本号、稳定版下载链接与 JSON-LD 的 `softwareVersion` / `downloadUrl` 由 Release 清单驱动，发布新版本后无需修改页面。需要时再更新静态回退与测试中的版本断言即可。
- `docs/preview-desktop.jpg` 与 `docs/preview-mobile.jpg` 为当前主页的预览截图；界面截图更新方式见“更新素材”一节。
- 字体 Manrope、JetBrains Mono、Noto Serif SC 均依据 SIL Open Font License 使用，许可文本位于 [public/licenses](public/licenses)。
- LanStock 名称、品牌图标与产品界面截图用于 LanStock 产品展示；如需复用请先确认授权。
