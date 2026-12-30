import './styles/base.css';
import './styles/sections.css';
import './styles/responsive.css';
import { syncReleases } from './release-sync';

import {
  ArchiveRestore,
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpFromLine,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Container,
  Copy,
  Cpu,
  createIcons,
  FileJson,
  FileSpreadsheet,
  FileText,
  FolderGit2,
  GitBranch,
  GitMerge,
  Globe,
  HardDrive,
  History,
  Image,
  Info,
  KeyRound,
  Laptop,
  ListChecks,
  LockKeyhole,
  Menu,
  MessageCircleQuestion,
  Monitor,
  PackagePlus,
  Play,
  Plus,
  RefreshCw,
  ScanBarcode,
  ScanEye,
  ScanLine,
  Search,
  Server,
  ServerCog,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
  Undo2,
  X
} from 'lucide';

const ICONS = {
  ArchiveRestore,
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpFromLine,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Container,
  Copy,
  Cpu,
  FileJson,
  FileSpreadsheet,
  FileText,
  FolderGit2,
  GitBranch,
  GitMerge,
  Globe,
  HardDrive,
  History,
  Image,
  Info,
  KeyRound,
  Laptop,
  ListChecks,
  LockKeyhole,
  Menu,
  MessageCircleQuestion,
  Monitor,
  PackagePlus,
  Play,
  Plus,
  RefreshCw,
  ScanBarcode,
  ScanEye,
  ScanLine,
  Search,
  Server,
  ServerCog,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
  Undo2,
  X
};

function renderIcons(root: HTMLElement | Document = document): void {
  createIcons({ icons: ICONS, root });
}

renderIcons();
void syncReleases();

/* Pointer clicks must not leave a focus outline behind; keyboard input
   restores the visible :focus-visible ring for navigation. */
const inputRoot = document.documentElement;
const markPointerInput = (): void => {
  inputRoot.dataset.input = 'pointer';
};
document.addEventListener('pointerdown', markPointerInput, { capture: true, passive: true });
document.addEventListener('mousedown', markPointerInput, { capture: true, passive: true });
document.addEventListener('touchstart', markPointerInput, { capture: true, passive: true });
document.addEventListener(
  'keydown',
  () => {
    inputRoot.dataset.input = 'keyboard';
  },
  true
);

/* -------------------------------------------------------------------------- */
/* Toast                                                                      */
/* -------------------------------------------------------------------------- */

const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
let toastTimer = 0;

function showToast(message: string): void {
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

/* -------------------------------------------------------------------------- */
/* Header: scroll state, reading progress, active section                     */
/* -------------------------------------------------------------------------- */

const header = document.getElementById('site-header');
const progressBar = document.getElementById('scroll-progress-bar');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const navTargets = navLinks
  .map((link) => {
    const id = link.getAttribute('href')?.slice(1);
    return id ? { link, section: document.getElementById(id) } : null;
  })
  .filter((item): item is { link: HTMLAnchorElement; section: HTMLElement } => Boolean(item?.section));

let scrollTicking = false;

function updateOnScroll(): void {
  scrollTicking = false;
  const y = window.scrollY || window.pageYOffset || 0;
  header?.classList.toggle('is-scrolled', y > 14);

  if (progressBar) {
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, y / scrollable));
    progressBar.style.width = `${(progress * 100).toFixed(2)}%`;
  }

  if (navTargets.length) {
    const pivot = window.innerHeight * 0.36;
    let active: { link: HTMLAnchorElement; section: HTMLElement } | null = null;
    for (const item of navTargets) {
      const rect = item.section.getBoundingClientRect();
      if (rect.top <= pivot && rect.bottom > pivot) {
        active = item;
        break;
      }
    }
    for (const item of navTargets) {
      item.link.classList.toggle('is-active', item === active);
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  }
}

function requestScrollUpdate(): void {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateOnScroll);
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate, { passive: true });
window.requestAnimationFrame(updateOnScroll);

/* -------------------------------------------------------------------------- */
/* Mobile navigation                                                          */
/* -------------------------------------------------------------------------- */

const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

function setMenu(open: boolean, restoreFocus = false): void {
  if (!navToggle || !mobileMenu) return;
  menuOpen = open;
  mobileMenu.hidden = !open;
  mobileMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  document.body.classList.toggle('nav-open', open);
  navToggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
  renderIcons(navToggle);
  if (restoreFocus) navToggle.focus();
}

navToggle?.addEventListener('click', () => setMenu(!menuOpen));

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) {
    setMenu(false, true);
  }
});

document.addEventListener('pointerdown', (event) => {
  if (!menuOpen) return;
  const target = event.target as Node | null;
  if (target && !mobileMenu?.contains(target) && !navToggle?.contains(target)) {
    setMenu(false);
  }
});

window.addEventListener('resize', () => {
  if (menuOpen && window.innerWidth > 980) setMenu(false);
});

/* -------------------------------------------------------------------------- */
/* Reveal on scroll                                                           */
/* -------------------------------------------------------------------------- */

const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  );
  revealElements.forEach((element) => revealObserver.observe(element));

  // 极旧浏览器或布局异常时的兜底：确保内容不会一直隐藏
  window.setTimeout(() => {
    revealElements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 1.15) {
        element.classList.add('is-visible');
      }
    });
  }, 1400);
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

/* -------------------------------------------------------------------------- */
/* Accessible tabs (workflow / sync / start)                                  */
/* -------------------------------------------------------------------------- */

function initTabs(group: string): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(`[data-tab-group="${group}"]`));
  const panels = Array.from(document.querySelectorAll<HTMLElement>(`[data-tab-panel="${group}"]`));
  if (!tabs.length || !panels.length) return;

  const activate = (id: string | undefined, focusTab = false): void => {
    if (!id) return;
    for (const tab of tabs) {
      const active = tab.dataset.tab === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    }
    for (const panel of panels) {
      const active = panel.dataset.panel === id;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    }
    if (group === 'start') resetCopyButton();
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const current = tabs.indexOf(tab);
      let next = current;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else next = (current - 1 + tabs.length) % tabs.length;
      activate(tabs[next].dataset.tab, true);
    });
  });
}

initTabs('workflow');
initTabs('sync');
initTabs('start');

/* -------------------------------------------------------------------------- */
/* Copy command                                                               */
/* -------------------------------------------------------------------------- */

const copyButton = document.getElementById('copy-command');
let copyResetTimer = 0;

function resetCopyButton(): void {
  if (!copyButton) return;
  copyButton.classList.remove('is-copied');
  const label = copyButton.querySelector('span');
  if (label) label.textContent = '复制命令';
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 某些权限或非安全环境会拒绝 Clipboard API，继续尝试兼容方案
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

copyButton?.addEventListener('click', async () => {
  const activePanel = document.querySelector<HTMLElement>('[data-tab-panel="start"]:not([hidden])');
  const code = activePanel?.querySelector('pre code')?.textContent?.trim() ?? '';
  if (!code) return;

  const copied = await writeClipboard(code);
  const label = copyButton.querySelector('span');

  if (copied) {
    copyButton.classList.add('is-copied');
    if (label) label.textContent = '已复制';
    showToast('命令已复制到剪贴板');
  } else {
    showToast('复制失败，请手动选择命令复制');
  }

  window.clearTimeout(copyResetTimer);
  copyResetTimer = window.setTimeout(resetCopyButton, 2200);
});

/* -------------------------------------------------------------------------- */
/* FAQ: one open at a time                                                    */
/* -------------------------------------------------------------------------- */

const faqItems = Array.from(document.querySelectorAll<HTMLDetailsElement>('.faq-item'));

faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item && other.open) other.open = false;
    });
  });
});

/* -------------------------------------------------------------------------- */
/* Misc                                                                       */
/* -------------------------------------------------------------------------- */

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
