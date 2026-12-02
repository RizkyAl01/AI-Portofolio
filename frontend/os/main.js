/**
 * RizkyOS XP - Main Bootstrap & Application Registry
 * Wires the Window Manager, portfolio data, all 14 desktop applications,
 * Windows XP Start Menu, initial workspace layout, and URL hash deep-linking.
 */

import { RizkyOS } from './wm.js';
import { DESKTOP_ICONS, PROJECTS } from './data.js';

import { messengerApp } from './apps/messenger.js';
import { browserApp } from './apps/browser.js';
import {
  explorerApp,
  notepadApp,
  pdfViewerApp,
  recycleBinApp,
} from './apps/explorer.js';
import { terminalApp } from './apps/terminal.js';
import { ojekRushApp, minesweeperApp } from './apps/game.js';
import { chessApp } from './apps/chess.js';
import { rubikApp } from './apps/rubik.js';
import { guestbookApp, displayApp, room3dApp } from './apps/extras.js';

const ALL_APPS = [
  explorerApp,
  browserApp,
  messengerApp,
  notepadApp,
  pdfViewerApp,
  recycleBinApp,
  terminalApp,
  ojekRushApp,
  minesweeperApp,
  chessApp,
  rubikApp,
  guestbookApp,
  displayApp,
  room3dApp,
];

const START_MENU = [
  {
    label: 'Programs',
    icon: 'programs',
    children: [
      { label: 'Windows Live Messenger (RizkyBot AI)', icon: 'messenger', appId: 'messenger' },
      { label: 'Internet Explorer 6', icon: 'ie', appId: 'browser', args: { page: 'home' } },
      { label: 'About Me', icon: 'info', appId: 'browser', args: { page: 'about' } },
      {
        label: 'CV Rizky (PDF)',
        icon: 'pdf',
        appId: 'pdf-viewer',
        args: { certId: 'cv-rizky-alviando', file: 'assets/certs/Rizky_Alviando_CV_ID.pdf' },
      },
      {
        label: 'Portofolio (PDF)',
        icon: 'pdf',
        appId: 'pdf-viewer',
        args: { certId: 'portfolio-deck', file: 'assets/certs/Portofolio_ML_AI_Rizky_Alviando.pdf' },
      },
      { label: 'My Computer', icon: 'computer', appId: 'explorer' },
      { label: 'Command Prompt (cmd.exe)', icon: 'dos', appId: 'terminal' },
      { label: 'Ruang 3D', icon: 'room3d', appId: 'room3d' },
    ],
  },
  {
    label: 'Games',
    icon: 'game',
    children: [
      { label: 'Ojek Rush XP', icon: 'game', appId: 'ojek-rush' },
      { label: 'Minesweeper XP', icon: 'minesweeper', appId: 'minesweeper' },
      { label: 'Catur XP', icon: 'chess', appId: 'chess' },
      { label: 'Rubik Solver XP', icon: 'rubik', appId: 'rubik' },
    ],
  },
  {
    label: 'Documents',
    icon: 'documents',
    children: [
      { label: 'README.txt', icon: 'notepad', appId: 'notepad', args: { doc: 'readme' } },
      {
        label: 'CV Rizky Alviando.pdf',
        icon: 'pdf',
        appId: 'pdf-viewer',
        args: { certId: 'cv-rizky-alviando', file: 'assets/certs/Rizky_Alviando_CV_ID.pdf' },
      },
      {
        label: 'Portofolio ML & AI.pdf',
        icon: 'pdf',
        appId: 'pdf-viewer',
        args: { certId: 'portfolio-deck', file: 'assets/certs/Portofolio_ML_AI_Rizky_Alviando.pdf' },
      },
      {
        label: 'Certificates Folder',
        icon: 'folder',
        appId: 'explorer',
        args: { path: 'C:\\Rizky\\Certificates' },
      },
    ],
  },
  {
    label: 'Community',
    icon: 'guestbook',
    children: [
      { label: 'RizkyBook XP Guestbook', icon: 'guestbook', appId: 'guestbook' },
    ],
  },
  {
    label: 'Settings',
    icon: 'settings',
    children: [
      { label: 'Display Properties', icon: 'display', appId: 'display' },
      { label: 'Cascade Windows', icon: 'programs', action: 'cascade' },
      { label: 'Toggle 2009 CRT Monitor', icon: 'crt', action: 'toggle-crt' },
      { label: 'Toggle Sound', icon: 'sound-on', action: 'toggle-sound' },
    ],
  },
  { divider: true },
  { label: 'Turn Off Computer...', icon: 'shutdown', action: 'shutdown' },
];

/**
 * Resolve a URL hash (e.g. `#chat`, `#projects`, `#project/aegislake`, `#dos`, `#game`, `#cv`)
 * into an `{ appId, args }` launch target, or `null` when no hash route matches.
 */
function resolveHashRoute(rawHash) {
  const cleaned = String(rawHash || '')
    .replace(/^#\/?/, '')
    .trim();
  if (!cleaned) return null;

  const lower = cleaned.toLowerCase();

  // Direct app / page shortcuts
  const routeMap = {
    chat: { appId: 'messenger' },
    messenger: { appId: 'messenger' },
    ai: { appId: 'messenger' },
    bot: { appId: 'messenger' },

    home: { appId: 'browser', args: { page: 'home' } },
    portfolio: { appId: 'browser', args: { page: 'home' } },
    ie: { appId: 'browser', args: { page: 'home' } },
    browser: { appId: 'browser', args: { page: 'home' } },
    about: { appId: 'browser', args: { page: 'about' } },
    experience: { appId: 'browser', args: { page: 'experience' } },
    exp: { appId: 'browser', args: { page: 'experience' } },
    projects: { appId: 'browser', args: { page: 'projects' } },
    proyek: { appId: 'browser', args: { page: 'projects' } },
    skills: { appId: 'browser', args: { page: 'skills' } },
    keahlian: { appId: 'browser', args: { page: 'skills' } },
    contact: { appId: 'browser', args: { page: 'contact' } },
    kontak: { appId: 'browser', args: { page: 'contact' } },
    search: { appId: 'browser', args: { page: 'search' } },
    cari: { appId: 'browser', args: { page: 'search' } },
    linkedin: { appId: 'browser', args: { page: 'agent:linkedin' } },
    github: { appId: 'browser', args: { page: 'agent:github' } },
    canva: { appId: 'browser', args: { page: 'agent:canva' } },

    dos: { appId: 'terminal' },
    terminal: { appId: 'terminal' },
    cmd: { appId: 'terminal' },

    game: { appId: 'ojek-rush' },
    ojek: { appId: 'ojek-rush' },
    'ojek-rush': { appId: 'ojek-rush' },
    minesweeper: { appId: 'minesweeper' },
    mines: { appId: 'minesweeper' },
    chess: { appId: 'chess' },
    catur: { appId: 'chess' },
    rubik: { appId: 'rubik' },
    rubiks: { appId: 'rubik' },
    cube: { appId: 'rubik' },

    cv: {
      appId: 'pdf-viewer',
      args: { certId: 'cv-rizky-alviando', file: 'assets/certs/Rizky_Alviando_CV_ID.pdf' },
    },
    resume: {
      appId: 'pdf-viewer',
      args: { certId: 'cv-rizky-alviando', file: 'assets/certs/Rizky_Alviando_CV_ID.pdf' },
    },
    portofolio: {
      appId: 'pdf-viewer',
      args: { certId: 'portfolio-deck', file: 'assets/certs/Portofolio_ML_AI_Rizky_Alviando.pdf' },
    },
    readme: { appId: 'notepad', args: { doc: 'readme' } },
    notepad: { appId: 'notepad', args: { doc: 'readme' } },

    explorer: { appId: 'explorer' },
    files: { appId: 'explorer' },
    computer: { appId: 'explorer' },
    certs: { appId: 'explorer', args: { path: 'C:\\Rizky\\Certificates' } },
    certificates: { appId: 'explorer', args: { path: 'C:\\Rizky\\Certificates' } },
    pdf: { appId: 'pdf-viewer' },

    guestbook: { appId: 'guestbook' },
    rizkybook: { appId: 'guestbook' },
    display: { appId: 'display' },
    settings: { appId: 'display' },
    wallpaper: { appId: 'display' },
    '3d': { appId: 'room3d' },
    room: { appId: 'room3d' },
    room3d: { appId: 'room3d' },
    recycle: { appId: 'recycle-bin' },
    trash: { appId: 'recycle-bin' },
    'recycle-bin': { appId: 'recycle-bin' },
  };

  if (routeMap[lower]) {
    return routeMap[lower];
  }

  // Search & Browser Agent deep links: #search:<query>, #search/<query>, #agent:<target>
  if (lower.startsWith('search:') || lower.startsWith('search/')) {
    const q = cleaned.replace(/^search[:/]/i, '').trim();
    return { appId: 'browser', args: { page: q ? `search:${q}` : 'search' } };
  }
  if (lower.startsWith('agent:') || lower.startsWith('agent/')) {
    const target = cleaned.replace(/^agent[:/]/i, '').trim();
    if (target) {
      return { appId: 'browser', args: { page: `agent:${target}` } };
    }
  }

  // Case study deep links: #project/<slug>, #projects/<slug>, #project:<slug>, or #<slug>
  if (lower.startsWith('project:') || lower.startsWith('project/') || lower.startsWith('projects/')) {
    const slug = cleaned.replace(/^projects?[:/]/i, '').trim();
    if (slug) {
      return { appId: 'browser', args: { page: `project:${slug}` } };
    }
  }

  const matchedProject = (PROJECTS || []).find(
    (p) =>
      String(p.slug || '').toLowerCase() === lower ||
      String(p.id || '').toLowerCase() === lower
  );
  if (matchedProject) {
    return { appId: 'browser', args: { page: `project:${matchedProject.slug || matchedProject.id}` } };
  }

  return null;
}

/**
 * Anchor RizkyBot Messenger cleanly on the right side of the desktop so the
 * left desktop icon columns and Bliss Windows XP workspace remain 100%
 * uncovered and immediately clickable.
 */
function openInitialDesktopWorkspace(os) {
  const vw = window.innerWidth;
  const vh = Math.max(360, window.innerHeight - 34);

  const msnW = Math.min(messengerApp.width || 465, vw - 24);
  const msnH = Math.min(messengerApp.height || 575, vh - 36);

  // Leave generous clearance on the left for the desktop icon columns (~240px)
  const rightAnchor = vw - msnW - 28;
  const msnLeft = Math.max(12, Math.min(vw - msnW - 12, Math.max(240, rightAnchor)));
  const msnTop = Math.max(18, Math.min(44, Math.floor((vh - msnH) * 0.32)));

  os.openApp('messenger', {
    _pos: { left: msnLeft, top: msnTop },
  });
}

function bootRizkyOS() {
  for (const appDef of ALL_APPS) {
    RizkyOS.registerApp(appDef);
  }

  const rootEl = document.getElementById('os-root');

  RizkyOS.init({
    rootEl,
    desktopIcons: DESKTOP_ICONS,
    startMenu: START_MENU,
    onBootComplete(os) {
      const hashRoute = resolveHashRoute(window.location.hash);
      if (hashRoute) {
        os.openApp(hashRoute.appId, hashRoute.args || {});
        return;
      }

      if (os.isMobile()) {
        // Mobile lands cleanly on Home Portfolio IE (single auto-maximized window, zero overlap)
        os.openApp('browser', { page: 'home' });
      } else {
        openInitialDesktopWorkspace(os);
      }
    },
  });

  // Live URL hash deep-linking after boot
  window.addEventListener('hashchange', () => {
    const hashRoute = resolveHashRoute(window.location.hash);
    if (hashRoute) {
      RizkyOS.openApp(hashRoute.appId, hashRoute.args || {});
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootRizkyOS, { once: true });
} else {
  bootRizkyOS();
}
