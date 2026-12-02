/**
 * RizkyOS XP - Authentic Windows XP Luna SVG Icon Library
 * Crisp 32x32 retro SVG icons with zero gradient ID collisions.
 */

const ICONS = {
  // Classic 2009 Windows XP My Computer (Curved CRT Monitor with Bliss + Boxed Tower)
  computer: `
    <!-- Boxed Desktop Tower on left/rear -->
    <rect x="2" y="9" width="9" height="20" fill="#2c3e50"/>
    <rect x="3" y="10" width="7" height="18" fill="#d9d6cc"/>
    <rect x="3" y="10" width="7" height="2" fill="#f5f3ec"/>
    <rect x="4" y="13" width="5" height="2" fill="#8b95a5"/>
    <rect x="4" y="16" width="5" height="1" fill="#5a6475"/>
    <rect x="4" y="21" width="2" height="2" fill="#32b832"/>
    <rect x="7" y="21" width="2" height="2" fill="#0066e6"/>
    <!-- Curved CRT Monitor bezel -->
    <rect x="8" y="3" width="22" height="18" fill="#263850"/>
    <rect x="9" y="4" width="20" height="16" fill="#ece9d8"/>
    <rect x="9" y="4" width="19" height="1" fill="#ffffff"/>
    <rect x="9" y="4" width="1" height="15" fill="#ffffff"/>
    <rect x="10" y="5" width="18" height="14" fill="#9eb1cc"/>
    <!-- Mini Bliss desktop inside CRT -->
    <rect x="11" y="6" width="16" height="12" fill="#3a8ee6"/>
    <rect x="12" y="7" width="5" height="2" fill="#e6f4ff"/>
    <rect x="20" y="8" width="5" height="1" fill="#ffffff"/>
    <rect x="11" y="12" width="16" height="4" fill="#4aa628"/>
    <rect x="11" y="13" width="10" height="3" fill="#63be38"/>
    <!-- Mini XP blue taskbar + green start -->
    <rect x="11" y="16" width="16" height="2" fill="#245edb"/>
    <rect x="11" y="16" width="4" height="2" fill="#3c9b3c"/>
    <!-- Power LED & Stand -->
    <rect x="25" y="19" width="2" height="1" fill="#28c828"/>
    <rect x="15" y="21" width="8" height="3" fill="#8c96a6"/>
    <rect x="16" y="21" width="6" height="2" fill="#d9d6cc"/>
    <rect x="11" y="24" width="16" height="4" fill="#263850"/>
    <rect x="12" y="25" width="14" height="2" fill="#ece9d8"/>
    <rect x="12" y="25" width="13" height="1" fill="#ffffff"/>
  `,

  // Windows XP Internet Explorer 6 (glossy blue 'e' + tilted golden orbital ring)
  ie: `
    <!-- Soft outer sky halo -->
    <rect x="10" y="4" width="12" height="2" fill="#0d59c9"/>
    <rect x="7" y="6" width="18" height="3" fill="#1b75e8"/>
    <rect x="5" y="9" width="22" height="14" fill="#2489f5"/>
    <rect x="7" y="23" width="18" height="3" fill="#1365d8"/>
    <rect x="10" y="26" width="12" height="2" fill="#0b4ab0"/>
    <!-- Glossy upper highlight -->
    <rect x="10" y="6" width="9" height="3" fill="#70bfff"/>
    <rect x="8" y="9" width="5" height="4" fill="#52afff"/>
    <!-- Crisp white 'e' letterform -->
    <rect x="11" y="10" width="10" height="2" fill="#ffffff"/>
    <rect x="10" y="12" width="3" height="9" fill="#ffffff"/>
    <rect x="19" y="12" width="3" height="4" fill="#ffffff"/>
    <rect x="12" y="15" width="10" height="2" fill="#ffffff"/>
    <rect x="11" y="20" width="10" height="2" fill="#ffffff"/>
    <rect x="19" y="19" width="2" height="2" fill="#ffffff"/>
    <!-- Iconic XP IE6 golden orbital ring -->
    <rect x="21" y="3" width="5" height="2" fill="#ffd233"/>
    <rect x="24" y="5" width="4" height="3" fill="#ffbb00"/>
    <rect x="26" y="8" width="3" height="4" fill="#e69500"/>
    <rect x="2" y="17" width="3" height="4" fill="#ffe066"/>
    <rect x="4" y="21" width="4" height="3" fill="#ffd233"/>
    <rect x="7" y="24" width="6" height="2" fill="#ffbb00"/>
    <rect x="13" y="25" width="6" height="2" fill="#e69500"/>
    <rect x="19" y="23" width="4" height="2" fill="#ffcc00"/>
  `,

  // Windows Live / MSN Messenger XP (classic twin green & blue buddy silhouettes)
  messenger: `
    <!-- Back Blue Buddy (right) -->
    <rect x="17" y="5" width="7" height="7" fill="#0d4f9e"/>
    <rect x="18" y="6" width="5" height="5" fill="#2d8cf0"/>
    <rect x="19" y="7" width="2" height="2" fill="#99d4ff"/>
    <rect x="14" y="13" width="13" height="11" fill="#0d4f9e"/>
    <rect x="15" y="14" width="11" height="9" fill="#1e78e0"/>
    <rect x="16" y="15" width="4" height="2" fill="#7ec4ff"/>
    <!-- Front Emerald Green Buddy (left) -->
    <rect x="8" y="9" width="8" height="8" fill="#145c1e"/>
    <rect x="9" y="10" width="6" height="6" fill="#46c246"/>
    <rect x="10" y="11" width="2" height="2" fill="#b8ff99"/>
    <rect x="4" y="18" width="16" height="11" fill="#145c1e"/>
    <rect x="5" y="19" width="14" height="9" fill="#33aa33"/>
    <rect x="6" y="20" width="5" height="2" fill="#99f088"/>
    <rect x="7" y="25" width="10" height="2" fill="#238823"/>
    <!-- Subtle online chat sparkle -->
    <rect x="23" y="21" width="5" height="5" fill="#ffffff"/>
    <rect x="24" y="22" width="3" height="3" fill="#ffaa00"/>
  `,

  // MS-DOS Prompt (classic Win95 console icon with C:\>)
  dos: `
    <rect x="2" y="4" width="28" height="24" fill="#000"/>
    <rect x="3" y="5" width="26" height="22" fill="#c0c0c0"/>
    <rect x="3" y="5" width="25" height="1" fill="#fff"/>
    <rect x="3" y="5" width="1" height="21" fill="#fff"/>
    <rect x="4" y="6" width="24" height="4" fill="#000080"/>
    <rect x="24" y="7" width="3" height="2" fill="#c0c0c0"/>
    <rect x="4" y="11" width="24" height="15" fill="#000"/>
    <!-- Pixel 'C:' -->
    <rect x="6" y="13" width="4" height="1" fill="#00ff66"/>
    <rect x="6" y="14" width="1" height="4" fill="#00ff66"/>
    <rect x="6" y="18" width="4" height="1" fill="#00ff66"/>
    <rect x="11" y="14" width="1" height="1" fill="#00ff66"/>
    <rect x="11" y="17" width="1" height="1" fill="#00ff66"/>
    <!-- Pixel '\' -->
    <rect x="13" y="13" width="1" height="2" fill="#00ff66"/>
    <rect x="14" y="15" width="1" height="2" fill="#00ff66"/>
    <rect x="15" y="17" width="1" height="2" fill="#00ff66"/>
    <!-- Pixel '>' -->
    <rect x="17" y="14" width="1" height="1" fill="#00ff66"/>
    <rect x="18" y="15" width="1" height="1" fill="#00ff66"/>
    <rect x="19" y="16" width="1" height="1" fill="#00ff66"/>
    <rect x="18" y="17" width="1" height="1" fill="#00ff66"/>
    <rect x="17" y="18" width="1" height="1" fill="#00ff66"/>
    <!-- Cursor block -->
    <rect x="21" y="18" width="4" height="1" fill="#fff"/>
    <rect x="6" y="21" width="12" height="1" fill="#008833"/>
  `,

  // Classic Win95 Notepad (cyan-bound spiral pad with lines)
  notepad: `
    <rect x="5" y="4" width="20" height="25" fill="#000"/>
    <rect x="6" y="5" width="18" height="23" fill="#fff"/>
    <rect x="6" y="5" width="18" height="4" fill="#008080"/>
    <rect x="6" y="5" width="18" height="1" fill="#00c0c0"/>
    <!-- Spiral rings -->
    <rect x="8" y="2" width="2" height="4" fill="#000"/>
    <rect x="12" y="2" width="2" height="4" fill="#000"/>
    <rect x="16" y="2" width="2" height="4" fill="#000"/>
    <rect x="20" y="2" width="2" height="4" fill="#000"/>
    <rect x="8" y="3" width="1" height="2" fill="#dfdfdf"/>
    <rect x="12" y="3" width="1" height="2" fill="#dfdfdf"/>
    <rect x="16" y="3" width="1" height="2" fill="#dfdfdf"/>
    <rect x="20" y="3" width="1" height="2" fill="#dfdfdf"/>
    <!-- Ruled text lines -->
    <rect x="8" y="11" width="13" height="1" fill="#000080"/>
    <rect x="8" y="14" width="14" height="1" fill="#808080"/>
    <rect x="8" y="17" width="12" height="1" fill="#808080"/>
    <rect x="8" y="20" width="14" height="1" fill="#808080"/>
    <rect x="8" y="23" width="9" height="1" fill="#808080"/>
    <!-- Diagonal yellow pencil on right -->
    <rect x="22" y="15" width="5" height="3" fill="#ffcc00"/>
    <rect x="20" y="18" width="5" height="3" fill="#ffcc00"/>
    <rect x="18" y="21" width="5" height="3" fill="#e6a800"/>
    <rect x="25" y="13" width="3" height="2" fill="#ff8080"/>
    <rect x="17" y="24" width="3" height="2" fill="#000"/>
  `,

  // Classic Win95 WordPad (rich document with blue 'W' badge)
  wordpad: `
    <rect x="4" y="3" width="22" height="26" fill="#000"/>
    <rect x="5" y="4" width="20" height="24" fill="#fff"/>
    <rect x="5" y="4" width="20" height="5" fill="#000080"/>
    <rect x="7" y="6" width="6" height="1" fill="#fff"/>
    <rect x="7" y="11" width="8" height="8" fill="#0066cc"/>
    <rect x="9" y="13" width="4" height="4" fill="#fff"/>
    <rect x="17" y="11" width="6" height="1" fill="#000"/>
    <rect x="17" y="14" width="6" height="1" fill="#808080"/>
    <rect x="17" y="17" width="5" height="1" fill="#808080"/>
    <rect x="7" y="21" width="16" height="1" fill="#808080"/>
    <rect x="7" y="24" width="12" height="1" fill="#808080"/>
  `,

  // Windows XP Warm Golden Folder
  folder: `
    <rect x="3" y="6" width="11" height="3" fill="#a66e00"/>
    <rect x="4" y="7" width="9" height="2" fill="#ffe680"/>
    <rect x="2" y="9" width="28" height="18" fill="#a66e00"/>
    <rect x="3" y="10" width="26" height="16" fill="#ffca3a"/>
    <rect x="3" y="10" width="25" height="2" fill="#fff0a6"/>
    <rect x="3" y="10" width="2" height="15" fill="#ffe57f"/>
    <rect x="3" y="24" width="26" height="2" fill="#e09f1f"/>
    <rect x="27" y="10" width="2" height="16" fill="#d99316"/>
    <rect x="5" y="13" width="22" height="1" fill="#ffd966"/>
  `,

  // Windows XP Open Golden Folder
  'folder-open': `
    <rect x="3" y="6" width="10" height="3" fill="#a66e00"/>
    <rect x="4" y="7" width="8" height="2" fill="#f5c23b"/>
    <rect x="2" y="9" width="23" height="16" fill="#a66e00"/>
    <rect x="3" y="10" width="21" height="14" fill="#e6a617"/>
    <!-- Paper peeking out -->
    <rect x="6" y="11" width="15" height="6" fill="#ffffff"/>
    <rect x="8" y="13" width="10" height="1" fill="#6b93d6"/>
    <!-- Tilted XP glossy front flap -->
    <rect x="4" y="15" width="26" height="12" fill="#996300"/>
    <rect x="5" y="16" width="24" height="10" fill="#ffcf48"/>
    <rect x="5" y="16" width="23" height="2" fill="#fff2b2"/>
    <rect x="5" y="24" width="24" height="2" fill="#d99212"/>
    <rect x="27" y="16" width="2" height="10" fill="#d99212"/>
  `,

  // Classic Retro PDF Certificate / Document
  pdf: `
    <rect x="5" y="2" width="17" height="28" fill="#000"/>
    <rect x="22" y="7" width="5" height="23" fill="#000"/>
    <rect x="22" y="3" width="1" height="4" fill="#000"/>
    <rect x="23" y="4" width="1" height="3" fill="#000"/>
    <rect x="24" y="5" width="1" height="2" fill="#000"/>
    <rect x="25" y="6" width="1" height="1" fill="#000"/>
    <rect x="6" y="3" width="15" height="26" fill="#fff"/>
    <rect x="21" y="8" width="5" height="21" fill="#fff"/>
    <rect x="21" y="4" width="4" height="4" fill="#dfdfdf"/>
    <rect x="21" y="7" width="5" height="1" fill="#808080"/>
    <!-- Bold red PDF ribbon -->
    <rect x="4" y="12" width="24" height="9" fill="#000"/>
    <rect x="5" y="13" width="22" height="7" fill="#cc0000"/>
    <rect x="5" y="13" width="22" height="1" fill="#ff4444"/>
    <!-- Crisp pixel 'P D F' -->
    <rect x="7" y="15" width="1" height="4" fill="#fff"/>
    <rect x="8" y="15" width="2" height="1" fill="#fff"/>
    <rect x="10" y="15" width="1" height="2" fill="#fff"/>
    <rect x="8" y="17" width="2" height="1" fill="#fff"/>
    <rect x="13" y="15" width="1" height="4" fill="#fff"/>
    <rect x="14" y="15" width="2" height="1" fill="#fff"/>
    <rect x="14" y="18" width="2" height="1" fill="#fff"/>
    <rect x="16" y="16" width="1" height="2" fill="#fff"/>
    <rect x="19" y="15" width="1" height="4" fill="#fff"/>
    <rect x="20" y="15" width="3" height="1" fill="#fff"/>
    <rect x="20" y="17" width="2" height="1" fill="#fff"/>
    <!-- Bottom doc lines -->
    <rect x="8" y="24" width="14" height="1" fill="#808080"/>
    <rect x="8" y="26" width="10" height="1" fill="#c0c0c0"/>
  `,

  // Retro Arcade Game / Ojek Rush XP (green racer scooter + checkered flag)
  game: `
    <rect x="2" y="4" width="28" height="24" fill="#000"/>
    <rect x="3" y="5" width="26" height="22" fill="#1a1a2e"/>
    <!-- Checkered top header -->
    <rect x="3" y="5" width="3" height="3" fill="#fff"/>
    <rect x="9" y="5" width="3" height="3" fill="#fff"/>
    <rect x="15" y="5" width="3" height="3" fill="#fff"/>
    <rect x="21" y="5" width="3" height="3" fill="#fff"/>
    <rect x="27" y="5" width="2" height="3" fill="#fff"/>
    <rect x="6" y="8" width="3" height="3" fill="#fff"/>
    <rect x="12" y="8" width="3" height="3" fill="#fff"/>
    <rect x="18" y="8" width="3" height="3" fill="#fff"/>
    <rect x="24" y="8" width="3" height="3" fill="#fff"/>
    <!-- Road strip -->
    <rect x="3" y="19" width="26" height="8" fill="#505050"/>
    <rect x="6" y="23" width="4" height="1" fill="#ffcc00"/>
    <rect x="14" y="23" width="4" height="1" fill="#ffcc00"/>
    <rect x="22" y="23" width="4" height="1" fill="#ffcc00"/>
    <!-- Green Ojek Rider silhouette -->
    <rect x="13" y="12" width="6" height="4" fill="#00cc44"/>
    <rect x="14" y="13" width="4" height="2" fill="#000"/>
    <rect x="11" y="16" width="10" height="5" fill="#00aa33"/>
    <rect x="13" y="17" width="6" height="2" fill="#80ffaa"/>
    <rect x="14" y="21" width="4" height="4" fill="#000"/>
    <rect x="15" y="22" width="2" height="2" fill="#ffcc00"/>
  `,

  // Classic Win95 Minesweeper (bevel tile + spiky naval mine)
  minesweeper: `
    <rect x="2" y="2" width="28" height="28" fill="#000"/>
    <rect x="3" y="3" width="26" height="26" fill="#c0c0c0"/>
    <rect x="3" y="3" width="25" height="2" fill="#fff"/>
    <rect x="3" y="3" width="2" height="25" fill="#fff"/>
    <rect x="3" y="27" width="26" height="2" fill="#808080"/>
    <rect x="27" y="3" width="2" height="26" fill="#808080"/>
    <!-- Spikes -->
    <rect x="15" y="5" width="2" height="22" fill="#000"/>
    <rect x="5" y="15" width="22" height="2" fill="#000"/>
    <rect x="8" y="8" width="2" height="2" fill="#000"/>
    <rect x="22" y="8" width="2" height="2" fill="#000"/>
    <rect x="8" y="22" width="2" height="2" fill="#000"/>
    <rect x="22" y="22" width="2" height="2" fill="#000"/>
    <!-- Mine core -->
    <rect x="11" y="9" width="10" height="14" fill="#000"/>
    <rect x="9" y="11" width="14" height="10" fill="#000"/>
    <!-- Classic white pixel highlight -->
    <rect x="12" y="12" width="3" height="3" fill="#fff"/>
    <rect x="19" y="19" width="2" height="2" fill="#555"/>
    <!-- Red danger dot corner -->
    <rect x="22" y="6" width="3" height="3" fill="#ff0000"/>
  `,

  // 90s Guestbook (hardcover blue/gold book with bookmark & quill)
  guestbook: `
    <rect x="4" y="3" width="22" height="26" fill="#000"/>
    <rect x="5" y="4" width="4" height="24" fill="#000066"/>
    <rect x="9" y="4" width="16" height="24" fill="#004499"/>
    <rect x="9" y="4" width="1" height="24" fill="#66aaff"/>
    <!-- Gold title plate -->
    <rect x="12" y="8" width="10" height="7" fill="#ffcc00"/>
    <rect x="13" y="9" width="8" height="5" fill="#ffffcc"/>
    <rect x="14" y="11" width="6" height="1" fill="#000080"/>
    <rect x="15" y="13" width="4" height="1" fill="#808080"/>
    <!-- Red bookmark ribbon -->
    <rect x="15" y="25" width="4" height="5" fill="#cc0000"/>
    <rect x="16" y="28" width="2" height="2" fill="#008080"/>
    <!-- White pages edge -->
    <rect x="25" y="5" width="2" height="22" fill="#fff"/>
    <rect x="27" y="5" width="1" height="22" fill="#000"/>
  `,

  // 3D Isometric Room (crisp retro pixel isometric cube with lit faces)
  room3d: `
    <!-- Top diamond face -->
    <polygon points="16,3 28,9 16,15 4,9" fill="#66e0e0" stroke="#000" stroke-width="1.5"/>
    <!-- Left wall face -->
    <polygon points="4,9 16,15 16,28 4,22" fill="#2288aa" stroke="#000" stroke-width="1.5"/>
    <!-- Right wall face -->
    <polygon points="28,9 16,15 16,28 28,22" fill="#0d4f73" stroke="#000" stroke-width="1.5"/>
    <!-- Glowing desk/window pixel accents -->
    <rect x="13" y="7" width="6" height="3" fill="#ffff66"/>
    <rect x="7" y="14" width="5" height="4" fill="#aaffff"/>
    <rect x="20" y="16" width="5" height="4" fill="#ffcc33"/>
  `,

  // Display Properties (CRT with colorful wallpaper + paintbrush)
  display: `
    <rect x="3" y="4" width="26" height="20" fill="#000"/>
    <rect x="4" y="5" width="24" height="18" fill="#c0c0c0"/>
    <rect x="4" y="5" width="23" height="1" fill="#fff"/>
    <rect x="4" y="5" width="1" height="17" fill="#fff"/>
    <rect x="6" y="7" width="20" height="14" fill="#808080"/>
    <rect x="7" y="8" width="18" height="12" fill="#008080"/>
    <!-- Retro color palette stripes inside screen -->
    <rect x="8" y="9" width="5" height="5" fill="#ff3366"/>
    <rect x="13" y="9" width="5" height="5" fill="#ffcc00"/>
    <rect x="18" y="9" width="6" height="5" fill="#33ccff"/>
    <rect x="8" y="14" width="8" height="5" fill="#00cc66"/>
    <rect x="16" y="14" width="8" height="5" fill="#000080"/>
    <!-- Stand -->
    <rect x="12" y="24" width="8" height="3" fill="#808080"/>
    <rect x="8" y="27" width="16" height="2" fill="#000"/>
    <rect x="9" y="26" width="14" height="2" fill="#c0c0c0"/>
  `,

  // Windows XP Recycle Bin (Empty translucent sky-blue ribbed bin)
  'recycle-empty': `
    <rect x="6" y="5" width="20" height="3" fill="#2c5a8a"/>
    <rect x="7" y="6" width="18" height="2" fill="#dceeff"/>
    <rect x="8" y="8" width="16" height="20" fill="#2c5a8a"/>
    <rect x="9" y="9" width="14" height="18" fill="#a8d4f5"/>
    <rect x="9" y="9" width="3" height="18" fill="#e6f5ff"/>
    <rect x="20" y="9" width="3" height="18" fill="#6da6d9"/>
    <!-- Glassy XP bin ribs -->
    <rect x="13" y="10" width="1" height="16" fill="#5b91c4"/>
    <rect x="18" y="10" width="1" height="16" fill="#5b91c4"/>
    <!-- Crisp green recycle emblem -->
    <rect x="14" y="14" width="4" height="2" fill="#229922"/>
    <rect x="13" y="16" width="2" height="4" fill="#2cb82c"/>
    <rect x="17" y="16" width="2" height="4" fill="#2cb82c"/>
    <rect x="14" y="19" width="4" height="2" fill="#187818"/>
  `,

  // Windows XP Recycle Bin (Full: translucent bin overflowing with papers)
  'recycle-full': `
    <!-- Crumpled papers sticking out of top -->
    <rect x="8" y="2" width="7" height="5" fill="#46688a"/>
    <rect x="9" y="3" width="5" height="4" fill="#ffffff"/>
    <rect x="15" y="1" width="8" height="6" fill="#46688a"/>
    <rect x="16" y="2" width="6" height="5" fill="#fff5b8"/>
    <rect x="17" y="4" width="4" height="1" fill="#88a2bd"/>
    <rect x="12" y="4" width="5" height="4" fill="#e8f2fc"/>
    <!-- Translucent sky-blue XP bin body -->
    <rect x="6" y="7" width="20" height="3" fill="#2c5a8a"/>
    <rect x="7" y="8" width="18" height="2" fill="#dceeff"/>
    <rect x="8" y="10" width="16" height="18" fill="#2c5a8a"/>
    <rect x="9" y="11" width="14" height="16" fill="#a8d4f5"/>
    <rect x="9" y="11" width="3" height="16" fill="#e6f5ff"/>
    <rect x="20" y="11" width="3" height="16" fill="#6da6d9"/>
    <rect x="13" y="12" width="1" height="14" fill="#5b91c4"/>
    <rect x="18" y="12" width="1" height="14" fill="#5b91c4"/>
    <!-- Crisp green recycle emblem -->
    <rect x="14" y="16" width="4" height="2" fill="#229922"/>
    <rect x="13" y="18" width="2" height="4" fill="#2cb82c"/>
    <rect x="17" y="18" width="2" height="4" fill="#2cb82c"/>
    <rect x="14" y="21" width="4" height="2" fill="#187818"/>
  `,

  // Iconic Windows XP 4-Quadrant Waving Flag Logo
  start: `
    <!-- Top-Left Red/Orange waving pane -->
    <polygon points="4,7 15,5 13,15 2,16" fill="#f25022" stroke="#992008" stroke-width="1"/>
    <polygon points="5,8 12,7 11,10 4,11" fill="#ff8559"/>
    <!-- Top-Right Emerald Green waving pane -->
    <polygon points="17,6 29,8 27,18 15,16" fill="#7fba00" stroke="#3f6e00" stroke-width="1"/>
    <polygon points="18,8 25,9 24,12 17,11" fill="#b4e84a"/>
    <!-- Bottom-Left Royal Blue waving pane -->
    <polygon points="2,18 13,17 11,27 1,26" fill="#00a4ef" stroke="#005599" stroke-width="1"/>
    <polygon points="3,19 10,19 9,22 2,22" fill="#66d4ff"/>
    <!-- Bottom-Right Golden Yellow waving pane -->
    <polygon points="15,18 27,20 25,29 13,27" fill="#ffb900" stroke="#9e6b00" stroke-width="1"/>
    <polygon points="16,20 23,21 22,24 15,23" fill="#ffe169"/>
  `,

  // Sound On (classic speaker + blue sound waves)
  'sound-on': `
    <rect x="4" y="12" width="6" height="8" fill="#000"/>
    <rect x="5" y="13" width="4" height="6" fill="#e6c840"/>
    <polygon points="10,12 18,6 18,26 10,20" fill="#dfdfdf" stroke="#000" stroke-width="1.5"/>
    <rect x="12" y="12" width="4" height="8" fill="#c0c0c0"/>
    <!-- Waves -->
    <rect x="21" y="12" width="2" height="8" fill="#0000cc"/>
    <rect x="24" y="9" width="2" height="14" fill="#0066ff"/>
    <rect x="27" y="6" width="2" height="20" fill="#0099ff"/>
  `,

  // Sound Off (classic speaker + red X)
  'sound-off': `
    <rect x="3" y="12" width="6" height="8" fill="#000"/>
    <rect x="4" y="13" width="4" height="6" fill="#c0c0c0"/>
    <polygon points="9,12 17,6 17,26 9,20" fill="#c0c0c0" stroke="#000" stroke-width="1.5"/>
    <!-- Red mute X -->
    <rect x="20" y="11" width="2" height="2" fill="#cc0000"/>
    <rect x="22" y="13" width="2" height="2" fill="#cc0000"/>
    <rect x="24" y="15" width="2" height="2" fill="#cc0000"/>
    <rect x="26" y="17" width="2" height="2" fill="#cc0000"/>
    <rect x="28" y="19" width="2" height="2" fill="#cc0000"/>
    <rect x="28" y="11" width="2" height="2" fill="#cc0000"/>
    <rect x="26" y="13" width="2" height="2" fill="#cc0000"/>
    <rect x="22" y="17" width="2" height="2" fill="#cc0000"/>
    <rect x="20" y="19" width="2" height="2" fill="#cc0000"/>
  `,

  // Classic Win95 Info Dialog Icon
  info: `
    <rect x="10" y="3" width="12" height="2" fill="#000"/>
    <rect x="6" y="5" width="20" height="2" fill="#000"/>
    <rect x="4" y="7" width="24" height="18" fill="#000"/>
    <rect x="6" y="25" width="20" height="2" fill="#000"/>
    <rect x="10" y="27" width="12" height="2" fill="#000"/>
    <rect x="10" y="5" width="12" height="22" fill="#fff"/>
    <rect x="6" y="7" width="20" height="18" fill="#fff"/>
    <rect x="14" y="8" width="4" height="4" fill="#0000cc"/>
    <rect x="14" y="14" width="4" height="10" fill="#0000cc"/>
    <rect x="12" y="14" width="2" height="2" fill="#0000cc"/>
    <rect x="12" y="22" width="8" height="2" fill="#0000cc"/>
  `,

  // Classic Win95 Warning Triangle
  warning: `
    <polygon points="16,3 30,28 2,28" fill="#ffff00" stroke="#000" stroke-width="2"/>
    <rect x="14" y="10" width="4" height="10" fill="#000"/>
    <rect x="14" y="22" width="4" height="4" fill="#000"/>
  `,

  // Classic Win95 Critical Error Circle
  error: `
    <rect x="10" y="3" width="12" height="2" fill="#000"/>
    <rect x="6" y="5" width="20" height="2" fill="#000"/>
    <rect x="4" y="7" width="24" height="18" fill="#000"/>
    <rect x="6" y="25" width="20" height="2" fill="#000"/>
    <rect x="10" y="27" width="12" height="2" fill="#000"/>
    <rect x="10" y="5" width="12" height="22" fill="#dd0000"/>
    <rect x="6" y="7" width="20" height="18" fill="#dd0000"/>
    <rect x="10" y="10" width="3" height="3" fill="#fff"/>
    <rect x="13" y="13" width="3" height="3" fill="#fff"/>
    <rect x="16" y="16" width="3" height="3" fill="#fff"/>
    <rect x="19" y="19" width="3" height="3" fill="#fff"/>
    <rect x="19" y="10" width="3" height="3" fill="#fff"/>
    <rect x="16" y="13" width="3" height="3" fill="#fff"/>
    <rect x="13" y="16" width="3" height="3" fill="#fff"/>
    <rect x="10" y="19" width="3" height="3" fill="#fff"/>
  `,

  // Generic Document File
  file: `
    <rect x="5" y="2" width="16" height="28" fill="#000"/>
    <rect x="21" y="7" width="6" height="23" fill="#000"/>
    <rect x="21" y="3" width="1" height="4" fill="#000"/>
    <rect x="22" y="4" width="1" height="3" fill="#000"/>
    <rect x="23" y="5" width="1" height="2" fill="#000"/>
    <rect x="24" y="6" width="1" height="1" fill="#000"/>
    <rect x="6" y="3" width="14" height="26" fill="#fff"/>
    <rect x="20" y="8" width="6" height="21" fill="#fff"/>
    <rect x="20" y="4" width="4" height="4" fill="#dfdfdf"/>
    <rect x="20" y="7" width="6" height="1" fill="#808080"/>
    <rect x="9" y="10" width="10" height="2" fill="#000080"/>
    <rect x="9" y="14" width="14" height="1" fill="#808080"/>
    <rect x="9" y="17" width="14" height="1" fill="#808080"/>
    <rect x="9" y="20" width="12" height="1" fill="#808080"/>
    <rect x="9" y="23" width="9" height="1" fill="#808080"/>
  `,

  // Hyperlink / Shortcut
  link: `
    <rect x="7" y="4" width="18" height="18" fill="#000"/>
    <rect x="8" y="5" width="16" height="16" fill="#3399ff"/>
    <rect x="10" y="7" width="12" height="2" fill="#fff"/>
    <rect x="10" y="11" width="12" height="2" fill="#99ddff"/>
    <rect x="14" y="5" width="2" height="16" fill="#0055aa"/>
    <rect x="8" y="13" width="16" height="2" fill="#0055aa"/>
    <!-- Classic Win95 Shortcut Arrow Box -->
    <rect x="3" y="18" width="11" height="11" fill="#000"/>
    <rect x="4" y="19" width="9" height="9" fill="#fff"/>
    <rect x="7" y="21" width="4" height="1" fill="#000"/>
    <rect x="10" y="22" width="1" height="3" fill="#000"/>
    <rect x="8" y="22" width="2" height="2" fill="#000"/>
    <rect x="6" y="24" width="2" height="2" fill="#000"/>
  `,

  // Retro AI Co-Processor Chip
  ai: `
    <!-- Gold pins -->
    <rect x="9" y="2" width="2" height="4" fill="#ffcc00"/>
    <rect x="15" y="2" width="2" height="4" fill="#ffcc00"/>
    <rect x="21" y="2" width="2" height="4" fill="#ffcc00"/>
    <rect x="9" y="26" width="2" height="4" fill="#ffcc00"/>
    <rect x="15" y="26" width="2" height="4" fill="#ffcc00"/>
    <rect x="21" y="26" width="2" height="4" fill="#ffcc00"/>
    <rect x="2" y="9" width="4" height="2" fill="#ffcc00"/>
    <rect x="2" y="15" width="4" height="2" fill="#ffcc00"/>
    <rect x="2" y="21" width="4" height="2" fill="#ffcc00"/>
    <rect x="26" y="9" width="4" height="2" fill="#ffcc00"/>
    <rect x="26" y="15" width="4" height="2" fill="#ffcc00"/>
    <rect x="26" y="21" width="4" height="2" fill="#ffcc00"/>
    <!-- Chip body -->
    <rect x="6" y="6" width="20" height="20" fill="#000"/>
    <rect x="7" y="7" width="18" height="18" fill="#2c3e50"/>
    <rect x="9" y="9" width="14" height="14" fill="#001a22"/>
    <!-- Glowing AI text -->
    <rect x="11" y="12" width="4" height="1" fill="#00ffaa"/>
    <rect x="11" y="13" width="1" height="7" fill="#00ffaa"/>
    <rect x="14" y="13" width="1" height="7" fill="#00ffaa"/>
    <rect x="12" y="16" width="2" height="1" fill="#00ffaa"/>
    <rect x="18" y="12" width="3" height="1" fill="#00e5ff"/>
    <rect x="19" y="13" width="1" height="6" fill="#00e5ff"/>
    <rect x="18" y="19" width="3" height="1" fill="#00e5ff"/>
  `,

  // Shut Down Icon (monitor with power symbol)
  shutdown: `
    <rect x="4" y="3" width="24" height="18" fill="#000"/>
    <rect x="5" y="4" width="22" height="16" fill="#c0c0c0"/>
    <rect x="7" y="6" width="18" height="12" fill="#000044"/>
    <!-- Red power icon -->
    <rect x="15" y="7" width="2" height="5" fill="#ff3333"/>
    <rect x="11" y="9" width="2" height="6" fill="#ff3333"/>
    <rect x="19" y="9" width="2" height="6" fill="#ff3333"/>
    <rect x="13" y="14" width="6" height="2" fill="#ff3333"/>
    <!-- Base -->
    <rect x="12" y="21" width="8" height="3" fill="#808080"/>
    <rect x="7" y="24" width="18" height="4" fill="#000"/>
    <rect x="8" y="25" width="16" height="2" fill="#c0c0c0"/>
  `,

  // Programs Folder (Start Menu)
  programs: `
    <rect x="3" y="8" width="10" height="3" fill="#000"/>
    <rect x="4" y="9" width="8" height="2" fill="#ffdd55"/>
    <rect x="2" y="11" width="24" height="16" fill="#000"/>
    <rect x="3" y="12" width="22" height="14" fill="#ffcc33"/>
    <rect x="3" y="12" width="21" height="1" fill="#ffffaa"/>
    <!-- Mini app window popping out -->
    <rect x="12" y="4" width="17" height="13" fill="#000"/>
    <rect x="13" y="5" width="15" height="11" fill="#fff"/>
    <rect x="13" y="5" width="15" height="3" fill="#000080"/>
    <rect x="15" y="10" width="11" height="1" fill="#008080"/>
    <rect x="15" y="13" width="8" height="1" fill="#808080"/>
  `,

  // Documents Folder (Start Menu)
  documents: `
    <rect x="3" y="9" width="10" height="3" fill="#000"/>
    <rect x="4" y="10" width="8" height="2" fill="#ffdd55"/>
    <rect x="2" y="12" width="25" height="15" fill="#000"/>
    <rect x="3" y="13" width="23" height="13" fill="#ffcc33"/>
    <!-- Crisp white document sheets peeking out -->
    <rect x="9" y="4" width="15" height="13" fill="#000"/>
    <rect x="10" y="5" width="13" height="11" fill="#fff"/>
    <rect x="12" y="7" width="9" height="1" fill="#cc0000"/>
    <rect x="12" y="10" width="9" height="1" fill="#000080"/>
    <rect x="12" y="13" width="6" height="1" fill="#808080"/>
  `,

  // Settings / Control Panel (Start Menu)
  settings: `
    <rect x="3" y="9" width="10" height="3" fill="#000"/>
    <rect x="4" y="10" width="8" height="2" fill="#ffdd55"/>
    <rect x="2" y="12" width="24" height="15" fill="#000"/>
    <rect x="3" y="13" width="22" height="13" fill="#ffcc33"/>
    <!-- Metallic pixel gear overlay -->
    <rect x="18" y="6" width="4" height="16" fill="#000"/>
    <rect x="12" y="12" width="16" height="4" fill="#000"/>
    <rect x="14" y="8" width="12" height="12" fill="#000"/>
    <rect x="15" y="9" width="10" height="10" fill="#dfdfdf"/>
    <rect x="19" y="7" width="2" height="14" fill="#dfdfdf"/>
    <rect x="13" y="13" width="14" height="2" fill="#dfdfdf"/>
    <rect x="17" y="11" width="6" height="6" fill="#008080"/>
    <rect x="18" y="12" width="4" height="4" fill="#000080"/>
  `,

  // Classic Win95 Chess (wood chessboard tile + crisp pixel knight piece)
  chess: `
    <!-- Outer frame & walnut border -->
    <rect x="2" y="2" width="28" height="28" fill="#000"/>
    <rect x="3" y="3" width="26" height="26" fill="#5c3614"/>
    <rect x="3" y="3" width="25" height="1" fill="#9c6838"/>
    <rect x="3" y="3" width="1" height="25" fill="#9c6838"/>
    <!-- 4x4 classic chessboard squares (6x6 each inside 4..28) -->
    <rect x="4" y="4" width="6" height="6" fill="#f0d9b5"/>
    <rect x="10" y="4" width="6" height="6" fill="#b58863"/>
    <rect x="16" y="4" width="6" height="6" fill="#f0d9b5"/>
    <rect x="22" y="4" width="6" height="6" fill="#b58863"/>
    <rect x="4" y="10" width="6" height="6" fill="#b58863"/>
    <rect x="10" y="10" width="6" height="6" fill="#f0d9b5"/>
    <rect x="16" y="10" width="6" height="6" fill="#b58863"/>
    <rect x="22" y="10" width="6" height="6" fill="#f0d9b5"/>
    <rect x="4" y="16" width="6" height="6" fill="#f0d9b5"/>
    <rect x="10" y="16" width="6" height="6" fill="#b58863"/>
    <rect x="16" y="16" width="6" height="6" fill="#f0d9b5"/>
    <rect x="22" y="16" width="6" height="6" fill="#b58863"/>
    <rect x="4" y="22" width="6" height="6" fill="#b58863"/>
    <rect x="10" y="22" width="6" height="6" fill="#f0d9b5"/>
    <rect x="16" y="22" width="6" height="6" fill="#b58863"/>
    <rect x="22" y="22" width="6" height="6" fill="#f0d9b5"/>
    <!-- Crisp foreground pixel Knight silhouette -->
    <rect x="13" y="5" width="4" height="2" fill="#000"/>
    <rect x="11" y="7" width="9" height="2" fill="#000"/>
    <rect x="9" y="9" width="12" height="3" fill="#000"/>
    <rect x="8" y="12" width="6" height="3" fill="#000"/>
    <rect x="14" y="12" width="8" height="4" fill="#000"/>
    <rect x="13" y="16" width="9" height="4" fill="#000"/>
    <rect x="11" y="20" width="11" height="3" fill="#000"/>
    <rect x="9" y="23" width="14" height="4" fill="#000"/>
    <!-- Knight inner charcoal body & crisp pixel highlights -->
    <rect x="14" y="6" width="2" height="1" fill="#ffffff"/>
    <rect x="12" y="8" width="6" height="1" fill="#4a4a4a"/>
    <rect x="10" y="10" width="9" height="2" fill="#2e2e2e"/>
    <rect x="12" y="10" width="2" height="1" fill="#ffffff"/>
    <rect x="9" y="12" width="4" height="2" fill="#2e2e2e"/>
    <rect x="15" y="13" width="5" height="3" fill="#3c3c3c"/>
    <rect x="19" y="10" width="1" height="8" fill="#686868"/>
    <rect x="14" y="16" width="6" height="4" fill="#2e2e2e"/>
    <rect x="12" y="21" width="8" height="1" fill="#555555"/>
    <rect x="10" y="24" width="12" height="2" fill="#383838"/>
    <rect x="10" y="24" width="11" height="1" fill="#888888"/>
  `,

  // Classic Win95 3x3 Multicolor Rubik's Cube pixel sprite (3D cube + crisp 3x3 face)
  rubik: `
    <!-- 3D Top Bevel Face (White / Yellow / Orange tiles) -->
    <polygon points="8,3 29,3 24,8 3,8" fill="#000"/>
    <polygon points="9,4 15,4 13,7 7,7" fill="#ffffff"/>
    <polygon points="16,4 22,4 20,7 14,7" fill="#ffd500"/>
    <polygon points="23,4 27,4 25,7 21,7" fill="#ff6600"/>
    <!-- 3D Right Bevel Face (Green / Blue / Red tiles) -->
    <polygon points="29,3 29,24 24,29 24,8" fill="#000"/>
    <polygon points="25,9 28,6 28,11 25,14" fill="#009b48"/>
    <polygon points="25,15 28,12 28,17 25,20" fill="#ffffff"/>
    <polygon points="25,21 28,18 28,23 25,26" fill="#0044cc"/>
    <!-- Front 3x3 Face Frame (x=3..25, y=8..30) -->
    <rect x="3" y="8" width="22" height="22" fill="#000"/>
    <!-- Row 1 -->
    <rect x="4" y="9" width="6" height="6" fill="#cc1111"/>
    <rect x="4" y="9" width="5" height="1" fill="#ff5555"/>
    <rect x="11" y="9" width="6" height="6" fill="#0044cc"/>
    <rect x="11" y="9" width="5" height="1" fill="#4488ff"/>
    <rect x="18" y="9" width="6" height="6" fill="#ffd500"/>
    <rect x="18" y="9" width="5" height="1" fill="#ffff88"/>
    <!-- Row 2 -->
    <rect x="4" y="16" width="6" height="6" fill="#009b48"/>
    <rect x="4" y="16" width="5" height="1" fill="#44dd88"/>
    <rect x="11" y="16" width="6" height="6" fill="#ffffff"/>
    <rect x="11" y="21" width="6" height="1" fill="#cccccc"/>
    <rect x="18" y="16" width="6" height="6" fill="#ff6600"/>
    <rect x="18" y="16" width="5" height="1" fill="#ffaa44"/>
    <!-- Row 3 -->
    <rect x="4" y="23" width="6" height="6" fill="#ffd500"/>
    <rect x="4" y="23" width="5" height="1" fill="#ffff88"/>
    <rect x="11" y="23" width="6" height="6" fill="#cc1111"/>
    <rect x="11" y="23" width="5" height="1" fill="#ff5555"/>
    <rect x="18" y="23" width="6" height="6" fill="#0044cc"/>
    <rect x="18" y="23" width="5" height="1" fill="#4488ff"/>
  `,

  // Bonus System Tray CRT Monitor Toggle Icon
  crt: `
    <rect x="3" y="5" width="26" height="19" fill="#000"/>
    <rect x="4" y="6" width="24" height="17" fill="#c0c0c0"/>
    <rect x="6" y="8" width="20" height="13" fill="#002211"/>
    <rect x="7" y="10" width="18" height="1" fill="#00ff66"/>
    <rect x="7" y="13" width="18" height="1" fill="#00cc44"/>
    <rect x="7" y="16" width="18" height="1" fill="#00ff66"/>
    <rect x="7" y="19" width="18" height="1" fill="#00cc44"/>
    <rect x="11" y="24" width="10" height="3" fill="#808080"/>
    <rect x="8" y="26" width="16" height="2" fill="#000"/>
  `,

  // System Tray Fullscreen Toggle Icon (4-corner outward pixel expansion arrows)
  fullscreen: `
    <rect x="3" y="4" width="26" height="24" fill="#000"/>
    <rect x="4" y="5" width="24" height="22" fill="#c3c3c3"/>
    <rect x="6" y="7" width="20" height="18" fill="#018281"/>
    <!-- Top-Left corner arrow -->
    <rect x="8" y="9" width="6" height="2" fill="#ffffff"/>
    <rect x="8" y="9" width="2" height="6" fill="#ffffff"/>
    <rect x="10" y="11" width="2" height="2" fill="#ffffff"/>
    <!-- Top-Right corner arrow -->
    <rect x="18" y="9" width="6" height="2" fill="#ffffff"/>
    <rect x="22" y="9" width="2" height="6" fill="#ffffff"/>
    <rect x="20" y="11" width="2" height="2" fill="#ffffff"/>
    <!-- Bottom-Left corner arrow -->
    <rect x="8" y="21" width="6" height="2" fill="#ffffff"/>
    <rect x="8" y="17" width="2" height="6" fill="#ffffff"/>
    <rect x="10" y="19" width="2" height="2" fill="#ffffff"/>
    <!-- Bottom-Right corner arrow -->
    <rect x="18" y="21" width="6" height="2" fill="#ffffff"/>
    <rect x="22" y="17" width="2" height="6" fill="#ffffff"/>
    <rect x="20" y="19" width="2" height="2" fill="#ffffff"/>
  `,

  // System Tray Exit Fullscreen Icon (4-corner inward pixel brackets)
  'fullscreen-exit': `
    <rect x="3" y="4" width="26" height="24" fill="#000"/>
    <rect x="4" y="5" width="24" height="22" fill="#c3c3c3"/>
    <rect x="6" y="7" width="20" height="18" fill="#00007c"/>
    <!-- Top-Left inward bracket -->
    <rect x="9" y="12" width="5" height="2" fill="#ffff94"/>
    <rect x="12" y="9" width="2" height="5" fill="#ffff94"/>
    <!-- Top-Right inward bracket -->
    <rect x="18" y="12" width="5" height="2" fill="#ffff94"/>
    <rect x="18" y="9" width="2" height="5" fill="#ffff94"/>
    <!-- Bottom-Left inward bracket -->
    <rect x="9" y="18" width="5" height="2" fill="#ffff94"/>
    <rect x="12" y="18" width="2" height="5" fill="#ffff94"/>
    <!-- Bottom-Right inward bracket -->
    <rect x="18" y="18" width="5" height="2" fill="#ffff94"/>
    <rect x="18" y="18" width="2" height="5" fill="#ffff94"/>
  `,

  // Crisp Win95 External Link / Open-in-New-Tab Icon (readable at 13-16px)
  'external-link': `
    <!-- Open square box (bottom-left) -->
    <rect x="4" y="10" width="10" height="3" fill="#000"/>
    <rect x="4" y="10" width="3" height="18" fill="#000"/>
    <rect x="4" y="25" width="18" height="3" fill="#000"/>
    <rect x="19" y="18" width="3" height="10" fill="#000"/>
    <!-- Top-right exit arrow head -->
    <rect x="17" y="4" width="11" height="3" fill="#00007c"/>
    <rect x="25" y="4" width="3" height="11" fill="#00007c"/>
    <!-- Crisp diagonal arrow shaft -->
    <rect x="22" y="7" width="3" height="3" fill="#00007c"/>
    <rect x="19" y="10" width="3" height="3" fill="#00007c"/>
    <rect x="16" y="13" width="3" height="3" fill="#00007c"/>
    <rect x="13" y="16" width="3" height="3" fill="#00007c"/>
  `,
};

const ALIASES = {
  explorer: 'computer',
  browser: 'ie',
  terminal: 'dos',
  'ojek-rush': 'game',
  'recycle-bin': 'recycle-full',
  'pdf-viewer': 'pdf',
  catur: 'chess',
  'rubik-solver': 'rubik',
  cert: 'pdf',
  doc: 'notepad',
  txt: 'notepad',
  exe: 'programs',
};

export const ICON_KEYS = Object.keys(ICONS);

/**
 * Return a crisp retro Windows 95 inline SVG string for the given icon key.
 * @param {string} key
 * @param {number} [size=32]
 * @returns {string}
 */
export function getIconSVG(key, size = 32) {
  const safeSize = Number(size) > 0 ? Number(size) : 32;
  const normalized = typeof key === 'string' ? key.trim().toLowerCase() : 'file';
  const resolved = ICONS[normalized] ? normalized : (ALIASES[normalized] || 'file');
  const body = ICONS[resolved] || ICONS.file;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${safeSize}" height="${safeSize}" shape-rendering="crispEdges" aria-hidden="true" style="display:block;flex-shrink:0;image-rendering:pixelated;">${body}</svg>`;
}
