// Auto-route WebGL 2.0 browser games: local ./play/ on GitHub Pages / localhost,
// or straight to GitHub Pages when hosted on Cloudflare Pages or any mirror!
const GITHUB_PLAY_BASE = "https://thesharkzmanout.github.io/days-with-howie/play";
const FORCE_GITHUB_PLAY = false;
const USE_LOCAL_PLAY =
  !FORCE_GITHUB_PLAY &&
  (window.location.hostname.endsWith("github.io") ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:");

function playUrl(gameFolder) {
  return (USE_LOCAL_PLAY ? "./play" : GITHUB_PLAY_BASE) + "/" + gameFolder + "/";
}

const GAMES = {
  dwh3: {
    id: "dwh3",
    title: "Days With Howie 3: The Fantastic, Bombastic, Amazing Sequel",
    version: "Official v2.2.0 Gold",
    releaseDate: "Dec 27, 2026",
    team: "Devon Turner, august988, Antigravity & Codex",
    engine: "Godot 4.7.2 (GL Compatibility)",
    display: "960 x 720 (4:3) + 3D SRT8 + Undertale Combat",
    vibe: "Peak Multiverse Chaos & Heart",
    pitch:
      "Friday night dinner at Chili's Booth 7 explodes into a 6-world multiverse adventure! Features an optional 60-second Story So Far recap, 3D Challenger SRT8 driving and street races, Undertale boss battles with Mabel onstage, 15 Dave Miller voice clips, 4 Secret Joke Endings, a 33-track Jukebox, and 4-player Halo 2 night!",
    chips: [
      "3,155/3,155 Automated Tests",
      "33-Track OST Jukebox",
      "60s Story So Far Recap",
      "4 Secret Joke Endings",
      "15-Game Arcade + 100% Gold Stamp"
    ],
    shots: [
      {
        src: "./assets/shots/dwh3-title.webp",
        caption: "Title Screen (v2.2.0): Story So Far recap, 33-Track Jukebox, live 100% Completion Stamp, and the full 7-member crew."
      },
      {
        src: "./assets/shots/dwh3-booth.webp",
        caption: "Act I - Chili's Booth 7: Seven friends, one mysterious $2.99 table game charge, and Channel 7 Breaking News."
      },
      {
        src: "./assets/shots/dwh3-drive.webp",
        caption: "3D Challenger SRT8 Street Race: Live cockpit gauges and Hubert riding shotgun against Barry's red Pontiac Torrent!"
      },
      {
        src: "./assets/shots/dwh3-ddlc.webp",
        caption: "Act II Multiverse Montage: Hop across Undertale, DDLC (all 4 custom poses!), Minecraft PS3, GTA SA, and 1987 DSaF."
      },
      {
        src: "./assets/shots/dwh3-battle.webp",
        caption: "Undertale-Style Boss Combat: Dodge pickles, sax waves, and blue/orange bars with unkillable Mabel throwing fireballs!"
      },
      {
        src: "./assets/shots/dwh3-halo2.webp",
        caption: "Epilogue - Halo 2 Game Night: 4-player Original Xbox split-screen on Lockout with live killfeed and plasma grenades!"
      }
    ],
    downloads: [
      {
        cls: "play-web",
        label: "PLAY IN BROWSER! (Instant WebGL 2.0)",
        sub: "No install! Works on Mac, Intel Mac, Chromebook, Windows, Linux & Controllers",
        url: playUrl("game3"),
        sameTab: USE_LOCAL_PLAY
      },
      {
        cls: "primary",
        label: "Download for Apple Silicon Mac",
        sub: "DaysWithHowie3-v2.2.0-Apple-Silicon.zip (131.3 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-3-v2.2.0/DaysWithHowie3-v2.2.0-Apple-Silicon.zip"
      },
      {
        cls: "primary",
        label: "Download for Windows x64",
        sub: "DaysWithHowie3-v2.2.0-Windows-x64.zip (139.0 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-3-v2.2.0/DaysWithHowie3-v2.2.0-Windows-x64.zip"
      },
      {
        cls: "secondary",
        label: "Portable Godot Pack (.pck)",
        sub: "DaysWithHowie3-v2.2.0.pck (106.3 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-3-v2.2.0/DaysWithHowie3-v2.2.0.pck"
      }
    ],
    features: [
      {
        head: "Newcomer-Friendly Story So Far:",
        body: "Jump right in with an optional 7-slide 60-second Story So Far recap on the Title Screen, or continue straight from Game 2's Family Ending."
      },
      {
        head: "6-World Multiverse & 15 Arcade Modes:",
        body: "Playable Chili's Refill Rush, DDLC cupcake baking/tea/snack raid/piano, 1987 DSaF pizza & springlock shifts, 3D Challenger street/drag/VR races, and 4P Halo 2!"
      },
      {
        head: "33-Track Jukebox & Voice Acting:",
        body: "Listen to 21 recomposed multi-section tracks plus 12 returning trilogy classics anytime, plus 15 authentic Dave Miller voice clips."
      },
      {
        head: "4 Secret Joke Endings & 100% Gold Stamp:",
        body: "Track Story completion, all 4 custom-illustrated Secret Joke Endings, and all 15 Arcade clears for the gleaming 100% Gold Stamp!"
      }
    ],
    macNote:
      "Apple Silicon Mac (M1/M2/M3/M4, macOS 13+). Unzip, move Days With Howie 3.app to Applications, right-click -> Open (or run: xattr -cr \"Days With Howie 3.app\"). Older Intel Macs can Play in Browser above!",
    winNote:
      "Verified on Windows 10/11! Extract the full ZIP first, then run DaysWithHowie3.exe with DaysWithHowie3.pck beside it. Click More info -> Run anyway if SmartScreen asks.",
    webNote:
      "Fast 960x720 WebGL 2.0 mode runs in Chrome, Firefox, Edge, or Safari 15+ (Mac, Intel Mac, Chromebook, Windows, Linux). Saves automatically in browser storage; press any Xbox/PS/Switch controller button to wake it up!"
  },

  dwh2: {
    id: "dwh2",
    title: "Days With Howie 2: The Unreachable",
    version: "Official v1.0.0",
    releaseDate: "Dec 27, 2026",
    team: "Devon Turner, august988, Antigravity & Codex",
    engine: "Godot 4.7.2 (GL Compatibility)",
    display: "960 x 720 (4:3) / 640 x 480 RPG",
    vibe: "Overwhelmingly Unhinged",
    pitch:
      "Start at the IHOP booth, work 3D kitchen and dining shifts, race your black Dodge Challenger SRT against Barry's tuned AWD Pontiac Torrent, and descend into The Unreachable for a bullet-hell RPG finale with an 18-track original soundtrack.",
    chips: [
      "509/509 Automated Tests",
      "18-Track Original OST",
      "3D Challenger Cockpit",
      "Bullet-Hell RPG",
      "Playable Epilogue"
    ],
    shots: [
      {
        src: "./assets/shots/dwh2-title.webp",
        caption: "Title Screen: Howie's Wings, Fries & Tires at dusk with both cars and the full crew."
      },
      {
        src: "./assets/shots/dwh2-cockpit.webp",
        caption: "Street Race: Live Challenger SRT cockpit with working gauges chasing Barry's AWD Torrent."
      },
      {
        src: "./assets/shots/dwh2-battle.webp",
        caption: "The Unreachable: Bullet-hell RPG combat with Mabel hurling golden lantern fireballs."
      },
      {
        src: "./assets/shots/dwh2-storefront.webp",
        caption: "Daytime Exterior: Step outside Howie's and check the $49 tire stack or head to the lot."
      },
      {
        src: "./assets/shots/dwh2-vr-track.webp",
        caption: "Apex VR Track: 2-lap circuit mode in 3rd-person chase cam against Barry's Torrent."
      },
      {
        src: "./assets/shots/dwh2-parking.webp",
        caption: "Sunset Parking Lot: Dynamic Day, Sunset, and Night lighting outside the restaurant."
      }
    ],
    downloads: [
      {
        cls: "play-web",
        label: "PLAY IN BROWSER! (Instant WebGL 2.0)",
        sub: "No install! Works on Mac, Intel Mac, Chromebook, Windows, Linux & Controllers",
        url: playUrl("game2"),
        sameTab: USE_LOCAL_PLAY
      },
      {
        cls: "primary",
        label: "Download for Apple Silicon Mac",
        sub: "DaysWithHowie2-v1.0.0-Apple-Silicon.zip (89.4 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-2-v1.0.0/DaysWithHowie2-v1.0.0-Apple-Silicon.zip"
      },
      {
        cls: "primary",
        label: "Download for Windows x64",
        sub: "DaysWithHowie2-v1.0.0-Windows-x64.zip (97.2 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-2-v1.0.0/DaysWithHowie2-v1.0.0-Windows-x64.zip"
      },
      {
        cls: "secondary",
        label: "Portable Godot Pack (.pck)",
        sub: "DaysWithHowie2-v1.0.0.pck (62.5 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-2-v1.0.0/DaysWithHowie2-v1.0.0.pck"
      },
      {
        cls: "subtle",
        label: "Spoiler-Free Player Guide",
        sub: "PLAY-v1.0.0.md (Controls & Tips)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-2-v1.0.0/PLAY-v1.0.0.md"
      }
    ],
    features: [
      {
        head: "Week 1 (Days 1 to 7):",
        body: "3D Kitchen fryer & plating rush, 3D Dining Room mopping, Arcade cabinets (Fin Frenzy, Barry Raceway Turbo, 2-Lap VR Track), and dynamic Day/Sunset/Night parking lot."
      },
      {
        head: "Challenger SRT Cockpit:",
        body: "Live calibrated speedometer and tachometer needles, working rearview mirror, mouse-look across the cabin, and [C] toggle to 3rd-person chase camera."
      },
      {
        head: "Week 2 (Days 8 to 14):",
        body: "Explore The Unreachable, fight or spare enemies with a blue pixel heart, recruit Mabel as an unkillable healer & fireball caster, and face a 6-wave finale."
      },
      {
        head: "Playable Epilogue Free Mode:",
        body: "Multiple endings, time-of-day switching, street & drag rematches, and post-credits free roam."
      }
    ],
    macNote:
      "Apple Silicon Mac (M1/M2/M3/M4, macOS 13+). Unzip, move Days With Howie 2.app to Applications, right-click -> Open. Older Intel Macs can Play in Browser above!",
    winNote:
      "Extract the full ZIP first. Launch DaysWithHowie2.exe from the extracted folder and keep DaysWithHowie2.pck right beside it.",
    webNote:
      "Fast 960x720 WebGL 2.0 mode runs in Chrome, Firefox, Edge, or Safari 15+ (Mac, Intel Mac, Chromebook, Windows, Linux). Saves automatically in browser storage; press any Xbox/PS/Switch controller button to wake it up!"
  },

  dwh1: {
    id: "dwh1",
    title: "Days With Howie",
    version: "Official v1.1.0",
    releaseDate: "Dec 27, 2026",
    team: "Devon Turner & august988",
    engine: "Godot 4.7.2 (GL Compatibility)",
    display: "960 x 720 (4:3)",
    vibe: "Cult Classic Weirdcore",
    pitch:
      "The office printer has no record of Milo Reed's life before this job. Spend 14 days working at a restaurant that sells wings, fries, and all-season tires, drive home in the dark, and cross into the Flipside.",
    chips: [
      "14-Day Story Campaign",
      "3D Kitchen & Cleaning",
      "Night Challenger Drive",
      "Flipside RPG Battles",
      "3 Save Slots"
    ],
    shots: [
      {
        src: "./assets/shots/dwh1-title.webp",
        caption: "Title Screen: Fourteen days. One deeply questionable restaurant."
      },
      {
        src: "./assets/shots/dwh1-dining.webp",
        caption: "Dining Room: Classic DSaF-inspired dialogue and high-stakes choices with Howie."
      },
      {
        src: "./assets/shots/dwh1-kitchen.webp",
        caption: "3D Kitchen Rush: Drop fries, pull the basket in the green zone, plate hot wings, ring the bell."
      },
      {
        src: "./assets/shots/dwh1-drive.webp",
        caption: "Driving Home: Cruise back from your shift in the black Challenger SRT on prototype Howie Tourings."
      },
      {
        src: "./assets/shots/dwh1-flipside.webp",
        caption: "The Flipside: Walk with the whole crew through Layer 1 Pastel Courtyard and glowing doors."
      },
      {
        src: "./assets/shots/dwh1-battle.webp",
        caption: "Flipside RPG Combat: Take on Brand-Perfect Howie and the Applause Speaker!"
      }
    ],
    downloads: [
      {
        cls: "play-web",
        label: "PLAY IN BROWSER! (Instant WebGL 2.0)",
        sub: "No install! Works on Mac, Intel Mac, Chromebook, Windows, Linux & Controllers",
        url: playUrl("game1"),
        sameTab: USE_LOCAL_PLAY
      },
      {
        cls: "primary",
        label: "Download for Apple Silicon Mac",
        sub: "Days-With-Howie-AppleSilicon-v1.1.0.zip (77.3 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-1-v1.1.0/Days-With-Howie-AppleSilicon-v1.1.0.zip"
      },
      {
        cls: "primary",
        label: "Download for Windows x64",
        sub: "Days-With-Howie-Windows64-v1.1.0.zip (86.3 MB)",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-1-v1.1.0/Days-With-Howie-Windows64-v1.1.0.zip"
      },
      {
        cls: "secondary",
        label: "Windows Split EXE (10 Parts)",
        sub: "Get all 10 parts and Rebuild-Howie.cmd on GitHub",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/tag/game-1-v1.1.0#split-download"
      },
      {
        cls: "subtle",
        label: "SHA-256 Checksums",
        sub: "Days-With-Howie-v1.1.0-SHA256SUMS.txt",
        url: "https://github.com/thesharkzmanout/days-with-howie/releases/download/game-1-v1.1.0/Days-With-Howie-v1.1.0-SHA256SUMS.txt"
      }
    ],
    features: [
      {
        head: "Restaurant Shifts:",
        body: "3D kitchen wing & fry orders, 3D dining room floor mopping, stockroom sorting, stage soundcheck, and playable arcade cabinets."
      },
      {
        head: "Day 8+ Investigation:",
        body: "Search the house for evidence, pin clues to the corkboard, pack supplies, and enter the Flipside through the workshop."
      },
      {
        head: "Turn-Based RPG Encounters:",
        body: "Fight, guard, or speak your way through Flipside bosses with Milo, Howie, Barry, Blueberry, and Bertha."
      },
      {
        head: "Built-In Safety Net:",
        body: "Three manual save slots plus morning autosaves and instant battle retries."
      }
    ],
    macNote:
      "Apple Silicon Mac (M1/M2/M3/M4, macOS 13+). Unzip, move Days With Howie.app to Applications, right-click -> Open. Older Intel Macs can Play in Browser above!",
    winNote:
      "Extract the ZIP and run Days-With-Howie-Windows64-v1.1.0.exe. Unsigned indie build; click More info -> Run anyway if SmartScreen asks.",
    webNote:
      "Fast 960x720 WebGL 2.0 mode runs in Chrome, Firefox, Edge, or Safari 15+ (Mac, Intel Mac, Chromebook, Windows, Linux). Saves automatically in browser storage; press any Xbox/PS/Switch controller button to wake it up!"
  }
};

const CREW = [
  {
    name: "Howie",
    role: "Shark / Owner / Tires",
    img: "./assets/stickers/howie.webp",
    quotes: [
      "Keep the tires off the curb, Milo. Those are prototype Howie Tourings.",
      "Wings, fries, and all-season radials. Name a better business model. You can't."
    ]
  },
  {
    name: "Milo",
    role: "Night Shift Survivor",
    img: "./assets/stickers/milo.webp",
    quotes: [
      "I just applied for a part-time fryer job. Why am I in another dimension?",
      "If the printer spits out one more blank page about me, I am taking my lunch break early."
    ]
  },
  {
    name: "Barry",
    role: "Pontiac Torrent Enthusiast",
    img: "./assets/stickers/barry.webp",
    quotes: [
      "My tuned AWD Pontiac Torrent actually has hands now, Milo. Pull up to the light.",
      "mmm ok i understand."
    ]
  },
  {
    name: "Blueberry",
    role: "Coolest Bear in Booth 4",
    img: "./assets/stickers/blueberry.webp",
    quotes: [
      "We friends tho.",
      "Honestly the $49 tire special is carrying this entire franchise."
    ]
  },
  {
    name: "Bertha",
    role: "Pink Shark / Reality Check",
    img: "./assets/stickers/bertha.webp",
    quotes: [
      "Existential dread is not an excuse to fail a health inspection.",
      "Don't worry Milo, we've got your back in the Flipside!"
    ]
  },
  {
    name: "Mabel",
    role: "Healer & Fireball Owl",
    img: "./assets/stickers/mabel.webp",
    quotes: [
      "Here dear, have a slice of warm pie and three golden lantern fireballs!",
      "I just kept tossing those pretty glowing blue snowballs in Halo 2, dear!"
    ]
  },
  {
    name: "Hubert",
    role: "Tech Genius / Shotgun Co-Pilot",
    img: "./assets/stickers/hubert.webp",
    quotes: [
      "Seatbelt's on. If we lose to a 2008 Pontiac Torrent I am walking home.",
      "Best twenty-dollar Xbox game ever made."
    ]
  },
  {
    name: "Dev",
    role: "Creator / Chateau Host",
    img: "./assets/stickers/dev.webp",
    quotes: [
      "Always check the baseboard outlet first, man.",
      "These sunglasses stay on indoors too, by the way. Who wants Lockout on Halo 2?"
    ]
  }
];

const initialHash = window.location.hash.replace("#", "");
let currentGame = GAMES[initialHash] ? initialHash : "dwh3";
let currentShot = 0;
let currentOS = "web";
let selectedCrew = 0;
const crewQuoteIdx = {};

const showcaseEl = document.getElementById("gameShowcase");
const crewGridEl = document.getElementById("crewGrid");
const crewBubbleEl = document.getElementById("crewBubble");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbCounter = document.getElementById("lbCounter");
const shiftToggle = document.getElementById("shiftToggle");
const secretToast = document.getElementById("secretToast");

// Ensure bottom collection "Play in Browser!" links route cleanly on Cloudflare Pages vs GitHub Pages
document.querySelectorAll("[data-play-game]").forEach((link) => {
  const folder = link.dataset.playGame;
  link.href = playUrl(folder);
  if (!USE_LOCAL_PLAY) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

function renderGame() {
  const g = GAMES[currentGame];
  if (currentShot >= g.shots.length) currentShot = 0;
  const activeShot = g.shots[currentShot];
  const isMac = currentOS === "mac";
  const isWin = currentOS === "win";
  const isWeb = currentOS === "web";

  const reqs = isWeb
    ? [
        ["Browser", "Chrome, Firefox, Edge, or Safari 15+"],
        ["Devices", "Mac, Older Intel Mac, Chromebook, Windows, Linux"],
        ["Graphics", "Fast 960x720 WebGL 2.0 + WebAssembly"],
        ["Download", "19 - 34 MB game pack + engine (auto-cached)"],
        ["Saves", "Automatic in Browser Storage (IndexedDB)"],
        ["Input", "Keyboard, Mouse, Xbox / PS / Switch Controller"]
      ]
    : isMac
    ? [
        ["OS", "macOS 13 (Ventura) or newer"],
        ["CPU", "Apple Silicon (M1 / M2 / M3 / M4) - Intel uses Web!"],
        ["RAM", "4 GB RAM"],
        ["GPU", "Metal / OpenGL 3.3 compatible"],
        ["Disk", "250 MB free space"],
        ["Input", "Keyboard, Mouse/Trackpad, or Controller"]
      ]
    : [
        ["OS", "Windows 10 / 11 (64-bit)"],
        ["CPU", "x86_64 Dual-Core 2.0 GHz+"],
        ["RAM", "4 GB RAM"],
        ["GPU", "OpenGL 3.3 / DirectX 11"],
        ["Disk", "250 MB free space"],
        ["Input", "Keyboard, Mouse, or Controller"]
      ];

  document.querySelectorAll(".special-card").forEach((btn) => {
    const active = btn.dataset.game === currentGame;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  showcaseEl.innerHTML = `
    <section class="hero-grid" aria-label="${g.title} showcase">
      <div class="crt-cabinet">
        <div class="crt-bezel-top">
          <span>HOWIE-VISION CRT  |  ${g.version.toUpperCase()}</span>
          <span>SHOT ${currentShot + 1} OF ${g.shots.length}</span>
        </div>

        <button type="button" class="crt-screen-btn" id="openLightboxBtn" aria-label="Open full-size screenshot">
          <img
            src="${activeShot.src}"
            alt="${activeShot.caption}"
            fetchpriority="high"
            width="960"
            height="720"
          >
          <span class="crt-zoom-hint">Click to Zoom</span>
        </button>

        <div class="crt-caption">
          <span>${activeShot.caption}</span>
        </div>

        <div class="filmstrip" role="group" aria-label="Choose screenshot">
          ${g.shots
            .map(
              (s, i) => `
            <button
              type="button"
              class="thumb-btn ${i === currentShot ? "active" : ""}"
              data-shot="${i}"
              aria-label="View screenshot ${i + 1}"
            >
              <img src="${s.src}" alt="" width="240" height="180" ${i === 0 ? "" : 'fetchpriority="low"'}>
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <aside class="order-card" aria-label="Download ${g.title}">
        <div class="order-top">
          <div>
            <h2 class="order-title">${g.title}</h2>
            <div style="font-size:0.84rem; color:var(--ink-soft); margin-top:4px;">
              ${g.version}  |  ${g.vibe}
            </div>
          </div>
          <div class="price-sticker">FREE!<br>$0.00</div>
        </div>

        <p class="order-pitch">${g.pitch}</p>

        <div class="meta-badges">
          ${g.chips.map((c) => `<span class="badge-chip">${c}</span>`).join("")}
        </div>

        <div class="dl-stack">
          ${g.downloads
            .map(
              (d) => `
            <a class="dl-btn ${d.cls}" href="${d.url}" ${d.sameTab ? "" : 'target="_blank" rel="noopener noreferrer"'}>
              <span class="dl-left">
                <span class="dl-label">${d.label}</span>
                <span class="dl-sub">${d.sub}</span>
              </span>
              <span class="dl-arrow" aria-hidden="true">-&gt;</span>
            </a>
          `
            )
            .join("")}
        </div>
      </aside>
    </section>

    <section class="details-grid" aria-label="Features and system requirements">
      <div class="menu-panel">
        <h2 class="section-heading">What's On The Menu</h2>
        <ul class="feature-list">
          ${g.features
            .map((f) => `<li><strong>${f.head}</strong> ${f.body}</li>`)
            .join("")}
        </ul>

        <div class="info-strip">
          <div class="info-box"><span>Release</span>${g.releaseDate}</div>
          <div class="info-box"><span>Engine</span>${g.engine}</div>
          <div class="info-box"><span>Display</span>${g.display}</div>
          <div class="info-box"><span>Team</span>${g.team}</div>
        </div>
      </div>

      <div class="receipt-wrap" aria-label="System requirements receipt">
        <div class="receipt-head">
          <h2>SYSTEM SPECS RECEIPT</h2>
          <p>HOWIE'S WINGS, FRIES &amp; TIRES  |  BOOTH 07</p>
        </div>

        <div class="os-tabs" role="tablist" aria-label="Platform">
          <button type="button" class="os-tab ${isWeb ? "active" : ""}" data-os="web" role="tab" aria-selected="${isWeb}">
            Web Browser
          </button>
          <button type="button" class="os-tab ${isMac ? "active" : ""}" data-os="mac" role="tab" aria-selected="${isMac}">
            macOS
          </button>
          <button type="button" class="os-tab ${isWin ? "active" : ""}" data-os="win" role="tab" aria-selected="${isWin}">
            Windows
          </button>
        </div>

        <div class="receipt-rows">
          ${reqs
            .map(
              ([k, v]) => `
            <div class="receipt-row">
              <strong>${k}</strong>
              <span>${v}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="receipt-note">
          <strong>Launch Tip:</strong> ${isWeb ? g.webNote : (isMac ? g.macNote : g.winNote)}
        </div>

        <div class="receipt-total">
          <span>TOTAL DUE</span>
          <span>$0.00 (FREE!)</span>
        </div>
      </div>
    </section>

    <section class="corkboard" id="gallery" aria-labelledby="galleryHeading">
      <div class="cork-header">
        <h2 class="cork-title" id="galleryHeading">${g.title} Photo Corkboard</h2>
        <span class="cork-hint">Click any Polaroid to inspect full size!</span>
      </div>
      <div class="polaroid-grid">
        ${g.shots
          .map(
            (s, i) => `
          <button type="button" class="polaroid" data-open-shot="${i}">
            <img src="${s.src}" alt="${s.caption}" loading="lazy" width="960" height="720">
            <div class="polaroid-cap">${s.caption}</div>
          </button>
        `
          )
          .join("")}
      </div>
    </section>
  `;

  showcaseEl.querySelectorAll("[data-shot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentShot = Number(btn.dataset.shot);
      renderGame();
    });
  });

  showcaseEl.querySelectorAll("[data-open-shot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.openShot));
    });
  });

  const openBtn = document.getElementById("openLightboxBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => openLightbox(currentShot));
  }

  showcaseEl.querySelectorAll("[data-os]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentOS = btn.dataset.os;
      renderGame();
    });
  });
}

function renderCrew() {
  crewGridEl.innerHTML = CREW.map(
    (c, i) => `
    <button type="button" class="crew-card ${i === selectedCrew ? "selected" : ""}" data-crew="${i}">
      <img src="${c.img}" alt="${c.name}" loading="lazy" width="180" height="240">
      <span class="crew-name">${c.name}</span>
      <span class="crew-role">${c.role}</span>
    </button>
  `
  ).join("");

  crewGridEl.querySelectorAll("[data-crew]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.crew);
      selectedCrew = idx;
      const c = CREW[idx];
      const nextQ = ((crewQuoteIdx[idx] ?? -1) + 1) % c.quotes.length;
      crewQuoteIdx[idx] = nextQ;
      crewBubbleEl.innerHTML = `<strong>${c.name}:</strong> "${c.quotes[nextQ]}"`;
      renderCrew();
    });
  });
}

function updateLightbox() {
  const g = GAMES[currentGame];
  const s = g.shots[currentShot];
  lbImg.src = s.src;
  lbImg.alt = s.caption;
  lbTitle.textContent = s.caption;
  lbCounter.textContent = `${g.title}  |  ${currentShot + 1} / ${g.shots.length}`;
}

function openLightbox(idx) {
  currentShot = idx;
  updateLightbox();
  if (!lightbox.open) {
    lightbox.showModal();
  }
}

document.getElementById("lbPrev").addEventListener("click", () => {
  const len = GAMES[currentGame].shots.length;
  currentShot = (currentShot - 1 + len) % len;
  updateLightbox();
});

document.getElementById("lbNext").addEventListener("click", () => {
  const len = GAMES[currentGame].shots.length;
  currentShot = (currentShot + 1) % len;
  updateLightbox();
});

lightbox.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  const len = GAMES[currentGame].shots.length;
  if (e.key === "ArrowLeft") {
    currentShot = (currentShot - 1 + len) % len;
    updateLightbox();
  } else if (e.key === "ArrowRight") {
    currentShot = (currentShot + 1) % len;
    updateLightbox();
  }
});

// Modern Web Guidance Safari fallback for <dialog closedby="any">
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightbox.addEventListener("pointerdown", (e) => {
    pressedOutside = outside(e, lightbox);
  });
  lightbox.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e, lightbox)) lightbox.close();
  });
}

// Top Special Switcher
document.querySelectorAll(".special-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentGame = btn.dataset.game;
    currentShot = 0;
    history.replaceState(null, "", "#" + currentGame);
    renderGame();
  });
});

// Bottom Series Jump Buttons
document.querySelectorAll("[data-jump-game]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentGame = btn.dataset.jumpGame;
    currentShot = 0;
    history.replaceState(null, "", "#" + currentGame);
    renderGame();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Day Shift / Night Shift Diner Switch
shiftToggle.addEventListener("click", () => {
  const isNight = document.documentElement.dataset.shift === "night";
  document.documentElement.dataset.shift = isNight ? "day" : "night";
  shiftToggle.textContent = isNight ? "Switch to Night Shift" : "Switch to Day Shift";
  shiftToggle.setAttribute("aria-pressed", String(!isNight));
});

// Secret "howie" Easter Egg
let keyBuf = "";
let toastTimer = null;
window.addEventListener("keydown", (e) => {
  if (e.key.length === 1) {
    keyBuf = (keyBuf + e.key.toLowerCase()).slice(-8);
    if (keyBuf.endsWith("howie")) {
      keyBuf = "";
      secretToast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => secretToast.classList.remove("show"), 3600);
    }
  }
});

// Route bottom Trilogy "Play in Browser!" links to local ./play/ on GitHub Pages,
// or straight to GitHub Pages when hosted on Cloudflare Pages or any mirror.
document.querySelectorAll("[data-play-game]").forEach((link) => {
  const folder = link.dataset.playGame;
  link.href = playUrl(folder);
  if (USE_LOCAL_PLAY) {
    link.removeAttribute("target");
    link.removeAttribute("rel");
  } else {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  }
});

renderGame();
renderCrew();
