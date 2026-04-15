// ============================================
// RETRO GAMES WEBSITE - JAVASCRIPT
// ============================================

// ============================================
// GAME DATABASE
// ============================================
const gameDatabase = [
  {
    id: 1,
    title: "Pac-Man",
    year: 1980,
    category: "Arcade",
    platform: "Arcade Cabinet",
    developer: "Namco",
    image: "images/pacman.jpg",
    description: "Pac-Man is one of the most iconic video games ever created. Developed by Namco and designed by Toru Iwatani, it was released in Japanese arcades in May 1980. Players control Pac-Man, a yellow, circular character, through a maze filled with dots, while being chased by four coloured ghosts: Blinky, Pinky, Inky, and Clyde. The goal is simple — eat all the dots without being caught. Power pellets in the corners temporarily turn the ghosts blue and vulnerable, allowing Pac-Man to eat them for bonus points. The game became a massive cultural phenomenon, spawning merchandise, a cartoon series, and countless sequels. It grossed over $1 billion in quarters within its first year in the US alone.",
    facts: ["Designed by Toru Iwatani, who wanted a game that appealed to women as well as men", "The original Japanese name was 'Puck-Man', changed for Western markets", "Over 400,000 arcade cabinets were sold worldwide", "Pac-Man has perfect score of 3,333,360 points — achieved by Billy Mitchell in 1999"]
  },
  {
    id: 2,
    title: "Space Invaders",
    year: 1978,
    category: "Arcade",
    platform: "Arcade Cabinet",
    developer: "Taito",
    image: "images/pacman.jpg",
    description: "Space Invaders, created by Tomohiro Nishikado and released by Taito in 1978, is one of the earliest and most influential shoot 'em up games. Players control a laser cannon that moves horizontally across the bottom of the screen, shooting at descending rows of alien invaders. As the player destroys invaders, the remaining ones speed up, increasing the difficulty. The game was so popular in Japan that it reportedly caused a national shortage of 100-yen coins. It is widely credited with popularising the video game industry globally and inspiring countless future shooters. Space Invaders helped transition the video game industry from novelty to a serious entertainment medium.",
    facts: ["Caused a ¥100 coin shortage in Japan shortly after release", "The speeding up of aliens as fewer remain was originally a hardware limitation, not intentional design", "The first game to save high scores", "Grossed over $500 million in its first year"]
  },
  {
    id: 3,
    title: "Donkey Kong",
    year: 1981,
    category: "Arcade",
    platform: "Arcade Cabinet",
    developer: "Nintendo",
    image: "images/mario.jpg",
    description: "Donkey Kong, released by Nintendo in 1981, was a groundbreaking arcade platformer designed by Shigeru Miyamoto. It was the first game to feature Jumpman — later known as Mario — as he attempts to rescue his girlfriend Pauline from the giant gorilla Donkey Kong. Players must navigate platforms, climb ladders, and jump over barrels and other obstacles while avoiding Donkey Kong's attacks. The game introduced cinematic storytelling to arcade games, with a brief intro showing how Donkey Kong escaped and kidnapped Pauline. It was a massive commercial success and became one of the defining games of the early 1980s arcade era.",
    facts: ["First appearance of Mario, originally called 'Jumpman'", "Designed by Shigeru Miyamoto, who also created Super Mario and Zelda", "The name 'Donkey Kong' was intended to convey 'stubborn ape' — Miyamoto misunderstood the English word 'donkey'", "The subject of a famous legal battle between Nintendo and Universal Studios over the Kong name"]
  },
  {
    id: 4,
    title: "Galaga",
    year: 1981,
    category: "Arcade",
    platform: "Arcade Cabinet",
    developer: "Namco",
    image: "images/pacman.jpg",
    description: "Galaga is a fixed shooter arcade game developed by Namco in 1981, and a sequel to Galaxian. Players control a starship at the bottom of the screen, shooting at formations of alien insects that swoop down in attack patterns. A unique mechanic allows the Galaga boss aliens to capture your ship with a tractor beam — if you then shoot the boss while your captured ship is being held, you get both ships and can fire double-width shots. The game is renowned for its addictive gameplay, satisfying sound design, and strategic depth. It remains one of the best-selling arcade games of all time and is still found in arcades and bars worldwide.",
    facts: ["One of the best-selling arcade games of all time", "Features a dual-ship mechanic where players can recover a captured ship", "The 'challenge stages' between levels were innovative for the time", "Still commonly found in arcades, restaurants and bars today"]
  },
  {
    id: 5,
    title: "Street Fighter II",
    year: 1991,
    category: "Arcade",
    platform: "Arcade / SNES / Mega Drive",
    developer: "Capcom",
    image: "images/pacman.jpg",
    description: "Street Fighter II, developed by Capcom and released in 1991, revolutionised the fighting game genre and became one of the most influential games ever made. Players choose from eight unique world warriors — including Ryu, Ken, Chun-Li, and Blanka — each with their own fighting style and special moves. The game introduced complex joystick motions for executing fireballs, dragon punches and more, creating a deep skill ceiling that kept players coming back. Its competitive multiplayer gave rise to a fighting game tournament scene that persists to this day in events like EVO. Street Fighter II single-handedly revitalised the arcade industry in the early 1990s.",
    facts: ["Sold over 25 million home console copies worldwide", "Sparked a massive rise in fighting game popularity and arcade revenue", "Chun-Li was one of gaming's first prominent female characters", "The competitive scene it spawned led to modern esports fighting game tournaments like EVO"]
  },
  {
    id: 6,
    title: "Super Mario Bros.",
    year: 1985,
    category: "Console",
    platform: "NES",
    developer: "Nintendo",
    image: "images/mario.jpg",
    description: "Super Mario Bros., developed and published by Nintendo in 1985, is one of the most important video games ever made. Designed by Shigeru Miyamoto and Takashi Tezuka, it follows Mario — and his brother Luigi in two-player mode — as they journey through the Mushroom Kingdom to rescue Princess Peach from the villainous Bowser. The game perfected side-scrolling platformer gameplay, with responsive controls, inventive level design, and a memorable soundtrack composed by Koji Kondo. It is widely credited with saving the North American video game industry following the crash of 1983. The game sold over 40 million copies and remains a cultural touchstone decades later.",
    facts: ["Sold over 40 million copies, making it one of the best-selling games of all time", "The iconic soundtrack was composed by Koji Kondo", "Credited with saving the North American video game industry after the 1983 crash", "Mario was originally called 'Jumpman' and appeared first in Donkey Kong (1981)"]
  },
  {
    id: 7,
    title: "The Legend of Zelda",
    year: 1986,
    category: "Console",
    platform: "NES",
    developer: "Nintendo",
    image: "images/mario.jpg",
    description: "The Legend of Zelda, released in 1986 for the NES, was a revolutionary action-adventure game designed by Shigeru Miyamoto and Takashi Tezuka. Players take on the role of Link as he explores the overworld of Hyrule, ventures through nine dungeons, and assembles the Triforce of Wisdom to defeat the evil Ganon and rescue Princess Zelda. The game was groundbreaking for its open-world exploration, non-linear design, and the inclusion of a battery-powered save feature — one of the first cartridges to allow players to save progress. It spawned one of gaming's longest-running and most beloved franchises, with games still being released today.",
    facts: ["One of the first cartridges to feature a battery save — allowing players to preserve progress", "The game cartridge was famously gold coloured in North America", "The name 'Zelda' was inspired by novelist Zelda Fitzgerald", "Spawned a franchise spanning over 20 main games across 35+ years"]
  },
  {
    id: 8,
    title: "Sonic the Hedgehog",
    year: 1991,
    category: "Console",
    platform: "Sega Mega Drive / Genesis",
    developer: "Sega",
    image: "images/mario.jpg",
    description: "Sonic the Hedgehog was released by Sega in 1991 as their answer to Nintendo's Mario, and it delivered in spectacular fashion. Designed by Yuji Naka and Naoto Ohshima, Sonic introduced a bold new gameplay philosophy centred on blistering speed. Players blast through colourful stages filled with loops, ramps, and enemies, collecting golden rings for protection and smashing Dr. Robotnik's badnik robots. The game's sense of momentum — building speed, launching off ramps, and maintaining flow — felt unlike anything before it. Sonic became Sega's mascot and the face of the so-called 'console wars' of the early 1990s, helping the Mega Drive outsell the SNES in several markets.",
    facts: ["Sonic was created specifically to rival Nintendo's Mario", "The Mega Drive was bundled with Sonic in many markets, massively boosting sales", "Sonic's idle animations were added as a subtle nod to players who left the controller untouched", "Yuji Naka coded the game engine almost entirely by himself"]
  },
  {
    id: 9,
    title: "Final Fantasy VI",
    year: 1994,
    category: "Console",
    platform: "SNES",
    developer: "Square",
    image: "images/mario.jpg",
    description: "Final Fantasy VI, released in 1994 by Square, is widely regarded as one of the greatest role-playing games ever made. Set in a steampunk world where magic has all but vanished, the game follows a large ensemble cast — including Terra, Locke, and Celes — in a rebellion against the totalitarian Gestahlian Empire, led by the unforgettable villain Kefka Palazzo. Unlike previous Final Fantasy games, FFVI has no single protagonist, giving each of its 14 playable characters rich backstories and personal arcs. The game is celebrated for its mature narrative themes including imperialism, identity, and existential despair, as well as its stunning musical score by Nobuo Uematsu.",
    facts: ["Features 14 playable characters — the most in the SNES Final Fantasy games", "The opera scene is often cited as one of gaming's most emotional moments", "Kefka is unique among JRPG villains — he actually succeeds in destroying the world", "Composer Nobuo Uematsu's score is considered one of gaming's greatest soundtracks"]
  },
  {
    id: 10,
    title: "Chrono Trigger",
    year: 1995,
    category: "Console",
    platform: "SNES",
    developer: "Square",
    image: "images/mario.jpg",
    description: "Chrono Trigger, released in 1995 by Square, is almost universally considered the greatest JRPG ever made. Developed by the 'Dream Team' of Hironobu Sakaguchi, Yuji Horii, and Akira Toriyama, it follows Crono and his companions as they travel through multiple time periods to prevent an apocalyptic future. The game is celebrated for its innovative Active Time Battle combat system, its multiple branching endings (13 in total), its lovable cast of characters, and its extraordinary musical score by Yasunori Mitsuda and Nobuo Uematsu. Every system in the game was meticulously crafted, from the seamless transition into battles to the New Game+ mode — a concept Chrono Trigger pioneered.",
    facts: ["Developed by the 'Dream Team': Hironobu Sakaguchi (FF creator), Yuji Horii (Dragon Quest), and Akira Toriyama (Dragon Ball artist)", "Features 13 different endings depending on player choices", "Pioneered the New Game+ feature, now standard across many RPGs", "Consistently ranked #1 in 'greatest games ever made' lists in Japan"]
  },
  {
    id: 11,
    title: "Tetris",
    year: 1984,
    category: "Handheld",
    platform: "Game Boy / Many platforms",
    developer: "Alexey Pajitnov",
    image: "images/tetris.png",
    description: "Tetris was created in 1984 by Soviet software engineer Alexey Pajitnov while working at the Soviet Academy of Sciences. The game tasks players with rotating and positioning falling tetrominoes — geometric shapes made of four squares — to complete horizontal lines, which then disappear. The game is elegantly simple yet endlessly deep, demanding spatial reasoning, quick thinking, and calm under pressure. When bundled with the Game Boy at launch in 1989, Tetris helped the handheld become a worldwide phenomenon. It is one of the best-selling and most-ported games in history, having appeared on virtually every platform ever made. The story of its rocky licensing journey from the Soviet Union to the West is the stuff of gaming legend.",
    facts: ["Created by Alexey Pajitnov in the Soviet Union — he didn't receive royalties until 1996", "Bundling Tetris with the Game Boy is credited as a key reason the handheld outsold rivals", "One of the best-selling games of all time across all platforms", "Studies suggest playing Tetris can reduce PTSD flashbacks by occupying the brain's visual processing"]
  },
  {
    id: 12,
    title: "Pokémon Red/Blue",
    year: 1996,
    category: "Handheld",
    platform: "Game Boy",
    developer: "Game Freak / Nintendo",
    image: "images/mario.jpg",
    description: "Pokémon Red and Blue, released in Japan in 1996 and worldwide in 1998-99, created a global cultural phenomenon that remains unmatched. Designed by Satoshi Tajiri, who was inspired by his childhood hobby of collecting insects, the games let players travel the Kanto region, catching wild Pokémon, battling trainers, and working towards completing the Pokédex of 151 creatures. The dual-version release — with certain Pokémon exclusive to each version — encouraged trading between players via the Game Boy Link Cable, fostering a social experience unlike any game before it. The franchise has since sold over 440 million games worldwide and spawned an anime, trading card game, toys, and much more.",
    facts: ["Inspired by creator Satoshi Tajiri's childhood hobby of insect collecting", "The dual release strategy was designed to encourage trading between friends", "Pokémon is the highest-grossing media franchise in history, surpassing even Star Wars", "Lavender Town's music was rumoured to cause anxiety — urban legend, but very effective creepypasta"]
  },
  {
    id: 13,
    title: "The Legend of Zelda: Link's Awakening",
    year: 1993,
    category: "Handheld",
    platform: "Game Boy",
    developer: "Nintendo",
    image: "images/mario.jpg",
    description: "The Legend of Zelda: Link's Awakening, released in 1993 for the original Game Boy, is one of the most impressive handheld games ever made. Link is shipwrecked on the mysterious Koholint Island and must collect eight Instruments of the Sirens to wake the Wind Fish and escape. What makes Link's Awakening remarkable is how it delivers a full Zelda experience on a tiny black-and-white screen, with clever dungeon design, memorable characters, and a surprisingly emotional story for its time. The game features appearances from Mario franchise characters and was developed largely as a passion project by Nintendo staff in their spare time. A gorgeous remake was released for Nintendo Switch in 2019.",
    facts: ["Developed largely as a passion project by Nintendo employees in their free time", "Features characters from the Mario universe — a first for a Zelda game", "The twist ending was considered quite emotionally impactful for a Game Boy title", "Remade in 2019 for Nintendo Switch with a stunning new art style"]
  },
  {
    id: 14,
    title: "Metroid II",
    year: 1991,
    category: "Handheld",
    platform: "Game Boy",
    developer: "Nintendo",
    image: "images/mario.jpg",
    description: "Metroid II: Return of Samus, released in 1991 for the Game Boy, is a landmark in portable game design. Players guide Samus Aran to the Metroid homeworld of SR388 on a mission to eradicate all Metroids. Unlike the first Metroid, this game takes place in confined underground tunnels and caves, creating a claustrophobic and atmospheric experience that perfectly suited the small Game Boy screen. The game introduced several iconic Metroid transformations and culminated in a boss encounter that became one of gaming's most memorable moments. Metroid II was later remade as Metroid: Samus Returns for the 3DS in 2017.",
    facts: ["Metroid II ends with a famous moment that directly connects to Super Metroid", "Samus's iconic Varia Suit appearance was refined in this game", "Remade in 2017 as Metroid: Samus Returns for Nintendo 3DS", "The game's structure — hunting down a set number of Metroids — was unique for its time"]
  },
  {
    id: 15,
    title: "Kirby's Dream Land",
    year: 1992,
    category: "Handheld",
    platform: "Game Boy",
    developer: "HAL Laboratory / Nintendo",
    image: "images/mario.jpg",
    description: "Kirby's Dream Land, released in 1992 for the Game Boy, introduced the world to Kirby — a pink, round, perpetually cheerful hero from Dream Land. Designed by Masahiro Sakurai (who was just 19 at the time), the game tasks Kirby with recovering stolen food and the Sparkling Stars from the villainous King Dedede. Kirby's signature ability to inhale enemies and spit them out as projectiles made for an accessible yet charming platformer. The game was deliberately designed to be approachable for younger players. While the copy ability wouldn't appear until Kirby's Adventure on NES, Dream Land laid the foundation for one of Nintendo's most beloved and enduring franchises.",
    facts: ["Designed by Masahiro Sakurai, who was only 19 years old at the time", "Kirby's copy ability wasn't in this first game — it was introduced in Kirby's Adventure (NES, 1993)", "Kirby was originally a placeholder pink blob — the team liked him so much he stayed", "Masahiro Sakurai later created Super Smash Bros."]
  },
  {
    id: 16,
    title: "DOOM",
    year: 1993,
    category: "PC",
    platform: "PC / DOS",
    developer: "id Software",
    image: "images/mario.jpg",
    description: "DOOM, released by id Software in 1993, defined the first-person shooter genre and changed gaming forever. Players control an unnamed space marine — known simply as Doomguy — fighting his way through demon-infested facilities on Mars and Hell itself. Developed by John Carmack, John Romero, and their small team, DOOM was a technical marvel for its time: its pseudo-3D engine created an illusion of depth that stunned players. The game popularised shareware distribution — the first episode was given away free — and became one of the most played games of the 1990s. Its fast movement, satisfying weapons, and relentless enemy pressure set the blueprint for shooters that followed.",
    facts: ["The shareware model — giving the first episode free — made it one of the most-played games of the 90s", "DOOM was installed on more computers than Windows 95 in its first year, according to Bill Gates", "Inspired a moral panic over video game violence, contributing to the creation of the ESRB ratings system", "id Software's engine technology was licensed to many other developers, spawning dozens of 'DOOM clones'"]
  },
  {
    id: 17,
    title: "Myst",
    year: 1993,
    category: "PC",
    platform: "PC / Mac",
    developer: "Cyan",
    image: "images/mario.jpg",
    description: "Myst, created by brothers Rand and Robyn Miller and released by Cyan in 1993, is one of the most influential games ever made. Players arrive on the mysterious island of Myst and must explore it and linked 'Ages' — surreal worlds accessed through magical books — piecing together a story of betrayal and imprisonment through environmental clues and puzzles. There are no enemies, no time pressure, and no death — just exploration and thinking. The game's pre-rendered, photorealistic visuals were breathtaking for the time and helped establish the CD-ROM as a mainstream gaming format. Myst became the best-selling PC game of its era, a title it held until The Sims in 2002.",
    facts: ["Best-selling PC game from 1993 until The Sims surpassed it in 2002", "Its stunning visuals helped drive mainstream adoption of CD-ROM drives", "There are no enemies or game over states — purely exploration and puzzle-solving", "A 1997 novel expanded the lore and became a New York Times bestseller"]
  },
  {
    id: 18,
    title: "SimCity",
    year: 1989,
    category: "PC",
    platform: "PC / Mac / Amiga",
    developer: "Maxis",
    image: "images/mario.jpg",
    description: "SimCity, designed by Will Wright and published by Maxis in 1989, created the city-building simulation genre. Players take the role of mayor, zoning land for residential, commercial, and industrial use, building roads, power plants, police stations, and more to grow a thriving city while managing a budget and dealing with disasters. The game had no win condition — it was simply about building and maintaining — which was a radical concept in gaming at the time. SimCity spawned numerous sequels, a console adaptation, and directly inspired The Sims. It showed that games could be open-ended creative tools rather than challenge-based experiences.",
    facts: ["Created the city-building genre, inspiring countless games", "Will Wright later created The Sims using concepts developed in SimCity", "Initially rejected by publishers because it had no win condition", "Included disaster scenarios including earthquakes, fires, and a Godzilla-like monster attack"]
  },
  {
    id: 19,
    title: "Commander Keen",
    year: 1990,
    category: "PC",
    platform: "PC / DOS",
    developer: "id Software",
    image: "images/mario.jpg",
    description: "Commander Keen, released in 1990 by id Software, proved that PCs could do console-quality side-scrolling platformers. Players control Billy Blaze — a child genius who goes by Commander Keen — on adventures through alien worlds in his homemade spaceship. The game was remarkable for its smooth scrolling on PC hardware of the era, achieved through John Carmack's innovative EGA graphics engine. It was distributed as shareware and became hugely popular in schools and homes. Commander Keen is historically significant as the game that helped establish id Software, who would go on to create Wolfenstein 3D, DOOM, and Quake.",
    facts: ["Proved that PCs could match console-quality side-scrolling — previously thought impossible", "Developed in just four months, beginning as a Mario Bros. PC demo pitched to Nintendo", "id Software used the success of Commander Keen to fund development of Wolfenstein 3D and DOOM", "Keen's pogo stick mechanic was considered highly innovative at the time"]
  },
  {
    id: 20,
    title: "Warcraft II",
    year: 1995,
    category: "PC",
    platform: "PC / DOS / Mac",
    developer: "Blizzard Entertainment",
    image: "images/mario.jpg",
    description: "Warcraft II: Tides of Darkness, released by Blizzard Entertainment in 1995, is a landmark in real-time strategy gaming. Players command either the human Alliance or the orcish Horde across campaign missions or skirmish maps, gathering resources, building bases, training armies, and destroying enemy strongholds. The game significantly expanded on its predecessor with improved graphics, naval and air units, and a richer lore that laid the foundation for what would become the entire Warcraft and World of Warcraft universe. Its multiplayer via dial-up modem and the early Battle.net service was groundbreaking, pioneering online RTS gaming years before broadband internet.",
    facts: ["Laid the lore foundation for the entire World of Warcraft universe", "One of the first games to feature online multiplayer via modem — a precursor to Battle.net", "Featured full voice acting for units, including the iconic 'Yes, my Lord' responses", "Warcraft II's map editor inspired a generation of modders, including the creators of what became DOTA"]
  }
];

// ============================================
// SEARCH FUNCTIONALITY (GLOBAL — ALL PAGES)
// ============================================

function initSearch() {
  const searchInputs = document.querySelectorAll('.search-input');

  searchInputs.forEach(input => {
    // Create dropdown
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.setAttribute('aria-label', 'Search results');
    input.parentElement.appendChild(dropdown);

    input.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();
      dropdown.innerHTML = '';

      if (!query || query.length < 1) {
        dropdown.classList.remove('active');
        return;
      }

      const matches = gameDatabase.filter(game =>
        game.title.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query) ||
        game.developer.toLowerCase().includes(query) ||
        game.platform.toLowerCase().includes(query) ||
        String(game.year).includes(query)
      );

      if (matches.length === 0) {
        dropdown.innerHTML = '<div class="search-no-results">No games found</div>';
        dropdown.classList.add('active');
        return;
      }

      matches.slice(0, 8).forEach((game, i) => {
        const item = document.createElement('button');
        item.className = 'search-result-item';
        item.setAttribute('role', 'option');
        item.setAttribute('tabindex', '0');
        item.innerHTML = `
          <span class="search-result-title">${highlightMatch(game.title, query)}</span>
          <span class="search-result-meta">${game.year} &bull; ${game.category}</span>
        `;
        item.addEventListener('click', () => {
          openGameModal(game);
          dropdown.classList.remove('active');
          input.value = '';
        });
        dropdown.appendChild(item);
      });

      dropdown.classList.add('active');
    });

    // Keyboard navigation
    input.addEventListener('keydown', function (e) {
      const items = dropdown.querySelectorAll('.search-result-item');
      const active = dropdown.querySelector('.search-result-item.focused');

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!active && items[0]) {
          items[0].classList.add('focused');
          items[0].focus();
        }
      }
      if (e.key === 'Escape') {
        dropdown.classList.remove('active');
        this.value = '';
      }
    });

    dropdown.addEventListener('keydown', function (e) {
      const items = [...dropdown.querySelectorAll('.search-result-item')];
      const activeIndex = items.findIndex(i => i === document.activeElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = items[activeIndex + 1];
        if (next) { items[activeIndex].classList.remove('focused'); next.classList.add('focused'); next.focus(); }
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (activeIndex === 0) { input.focus(); items[0].classList.remove('focused'); }
        else { const prev = items[activeIndex - 1]; items[activeIndex].classList.remove('focused'); prev.classList.add('focused'); prev.focus(); }
      }
      if (e.key === 'Escape') {
        dropdown.classList.remove('active');
        input.value = '';
        input.focus();
      }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!input.parentElement.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  });
}

function highlightMatch(text, query) {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;
  return text.slice(0, index) +
    `<mark>${text.slice(index, index + query.length)}</mark>` +
    text.slice(index + query.length);
}

// ============================================
// GAME DETAIL MODAL
// ============================================

function createGameModal() {
  if (document.getElementById('gameDetailModal')) return;

  const modal = document.createElement('div');
  modal.id = 'gameDetailModal';
  modal.className = 'game-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'game-modal-title');
  modal.innerHTML = `
    <div class="game-modal-content">
      <button class="game-modal-close" id="gameModalClose" aria-label="Close game info">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="game-modal-body">
        <div class="game-modal-image-wrap">
          <img id="gameModalImage" src="" alt="" class="game-modal-image">
          <div class="game-modal-badges">
            <span id="gameModalYear" class="game-modal-badge badge-year"></span>
            <span id="gameModalCategory" class="game-modal-badge badge-cat"></span>
          </div>
        </div>
        <div class="game-modal-info">
          <h2 id="game-modal-title" class="game-modal-title font-pixel"></h2>
          <div class="game-modal-meta">
            <span id="gameModalDev" class="game-modal-meta-item"></span>
            <span id="gameModalPlatform" class="game-modal-meta-item"></span>
          </div>
          <p id="gameModalDesc" class="game-modal-desc"></p>
          <div class="game-modal-facts">
            <h3 class="font-pixel game-modal-facts-title">Did You Know?</h3>
            <ul id="gameModalFacts" class="game-modal-facts-list"></ul>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('gameModalClose').addEventListener('click', closeGameModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeGameModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeGameModal();
  });
}

function openGameModal(game) {
  createGameModal();
  const modal = document.getElementById('gameDetailModal');

  document.getElementById('game-modal-title').textContent = game.title;
  document.getElementById('gameModalYear').textContent = game.year;
  document.getElementById('gameModalCategory').textContent = game.category;
  document.getElementById('gameModalDev').textContent = '🎮 ' + game.developer;
  document.getElementById('gameModalPlatform').textContent = '📺 ' + game.platform;
  document.getElementById('gameModalDesc').textContent = game.description;
  document.getElementById('gameModalImage').src = game.image;
  document.getElementById('gameModalImage').alt = game.title;

  const factsList = document.getElementById('gameModalFacts');
  factsList.innerHTML = '';
  game.facts.forEach(fact => {
    const li = document.createElement('li');
    li.className = 'game-modal-fact-item';
    li.textContent = fact;
    factsList.appendChild(li);
  });

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('gameModalClose').focus();
}

function closeGameModal() {
  const modal = document.getElementById('gameDetailModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ============================================
// MOBILE MENU
// ============================================
const mobileToggle = document.querySelector('.mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', function () {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.classList.toggle('active');

    if (!isExpanded) {
      this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
      this.setAttribute('aria-label', 'Close menu');
    } else {
      this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      this.setAttribute('aria-label', 'Open menu');
    }
  });
}

// ============================================
// ACCORDION
// ============================================
const accordionTriggers = document.querySelectorAll('.accordion-trigger');

accordionTriggers.forEach(trigger => {
  trigger.addEventListener('click', function () {
    const item = this.closest('.accordion-item');
    const isExpanded = this.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('.accordion-item').forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
        otherItem.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      }
    });

    this.setAttribute('aria-expanded', !isExpanded);
    item.classList.toggle('active');
  });

  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.click();
    }
  });
});

// ============================================
// IMAGE MODAL (GALLERY)
// ============================================
const galleryImages = [
  { src: 'images/retro-hero.png', alt: 'Retro gaming collage', title: 'The Golden Era of Gaming' },
  { src: 'images/retro-collection.jpg', alt: '80s gaming collection', title: '80s Gaming Collection' },
  { src: 'images/mario.jpg', alt: 'Super Mario Bros gameplay', title: 'Super Mario Bros Gameplay' },
  { src: 'images/retro-gaming-today.png', alt: 'Retro gaming pixel art', title: 'Retro Gaming Today' },
  { src: 'images/retro-arcade.png', alt: 'Classic arcade room', title: 'Classic Arcade Room' }
];

let currentImageIndex = 0;
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modal-title');
const modalCounter = document.getElementById('modalCounter');

function openModal(index) {
  if (!imageModal) return;
  currentImageIndex = index;
  updateModalImage();
  imageModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  imageModal.querySelector('.modal-close').focus();
}

function closeModal() {
  if (!imageModal) return;
  imageModal.classList.remove('active');
  document.body.style.overflow = '';
}

function updateModalImage() {
  const image = galleryImages[currentImageIndex];
  if (modalImage) { modalImage.src = image.src; modalImage.alt = image.alt; }
  if (modalTitle) modalTitle.textContent = image.title;
  if (modalCounter) modalCounter.textContent = `${currentImageIndex + 1} of ${galleryImages.length}`;
}

function prevImage() {
  currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : galleryImages.length - 1;
  updateModalImage();
}

function nextImage() {
  currentImageIndex = currentImageIndex < galleryImages.length - 1 ? currentImageIndex + 1 : 0;
  updateModalImage();
}

if (imageModal) {
  imageModal.addEventListener('click', function (e) {
    if (e.target === imageModal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (!imageModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });
}

// ============================================
// FORM VALIDATION
// ============================================
const form = document.getElementById('requestForm');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);
  if (field && error) {
    field.classList.add('error');
    error.textContent = message;
    error.style.display = 'block';
    field.setAttribute('aria-invalid', 'true');
  }
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);
  if (field && error) {
    field.classList.remove('error');
    error.style.display = 'none';
    field.setAttribute('aria-invalid', 'false');
  }
}

function resetForm() {
  if (form && formSuccess) {
    form.reset();
    form.style.display = 'block';
    formSuccess.style.display = 'none';
    ['name', 'email', 'retroType', 'message'].forEach(clearError);
  }
}

if (form) {
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', function () { clearError(this.id); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    if (!name) { showError('name', 'Name is required'); isValid = false; }
    else if (name.length > 100) { showError('name', 'Name must be less than 100 characters'); isValid = false; }

    const email = document.getElementById('email').value.trim();
    if (!email) { showError('email', 'Email is required'); isValid = false; }
    else if (!validateEmail(email)) { showError('email', 'Please enter a valid email'); isValid = false; }

    const retroType = document.getElementById('retroType').value;
    if (!retroType) { showError('retroType', 'Please select a retro type'); isValid = false; }

    const message = document.getElementById('message').value.trim();
    if (!message) { showError('message', 'Message is required'); isValid = false; }
    else if (message.length < 10) { showError('message', 'Message must be at least 10 characters'); isValid = false; }
    else if (message.length > 1000) { showError('message', 'Message must be less than 1000 characters'); isValid = false; }

    if (isValid) {
      form.style.display = 'none';
      formSuccess.style.display = 'block';
    }
  });
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetElement.setAttribute('tabindex', '-1');
      targetElement.focus();
    }
  });
});

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  initSearch();
  createGameModal();
});