/* Dati di fallback, dizionario bilingue EN/IT, icone Linux e Windows 7, temi e helper DOM */
(function () {
  var App = window.REDINN = window.REDINN || {};

  /* ====== CONTENUTI DI FALLBACK (modificabili in content.json o via #admin) ====== */
  App.ME = {
    name: 'Redinn',
    role: { en: 'Developer and designer', it: 'Sviluppatore e designer' },
    place: { en: 'Italy', it: 'Italia' },
    bio: {
      en: [
        "Hi, I'm Redinn. I like building small, useful tools, from the command line to the web.",
        'I mostly work with JavaScript and Python, and I spend a lot of time in the terminal. I prefer simple things that work.',
        "I'm currently learning Rust and Docker. If you have a project or an idea, write to me."
      ],
      it: [
        'Ciao, sono Redinn. Mi piace costruire strumenti piccoli e utili, dalla riga di comando al web.',
        'Lavoro soprattutto con JavaScript e Python, e passo molto tempo nel terminale. Preferisco le cose semplici che funzionano.',
        "Sto studiando Rust e Docker. Se hai un progetto o un'idea, scrivimi."
      ]
    },
    stack: ['JavaScript', 'Python', 'Linux/Shell'],
    email: 'name@example.com',
    github: 'github.com/yourname',
    linkedin: 'linkedin.com/in/yourname'
  };

  App.TIERS = ['favorite', 'secondary', 'minor'];
  App.normTier = function (t) { return App.TIERS.indexOf(t) >= 0 ? t : 'secondary'; };

  App.PROJECTS = [
    { dir: 'weather-cli', year: 2026, tier: 'favorite', tag: ['Python', 'CLI'], link: 'github.com/yourname/weather-cli',
      desc: { en: 'Weather forecasts from the command line, with ASCII charts.', it: 'Previsioni del tempo dalla riga di comando, con grafici ASCII.' } },
    { dir: 'recipe-box', year: 2025, tier: 'favorite', tag: ['JavaScript', 'Web'], link: 'github.com/yourname/recipe-box',
      desc: { en: 'Web app to save and search recipes. Works offline too.', it: 'Web app per salvare e cercare ricette. Funziona anche offline.' } },
    { dir: 'dotfiles', year: 2025, tier: 'secondary', tag: ['Linux', 'Shell'], link: 'github.com/yourname/dotfiles',
      desc: { en: 'My terminal and editor setup, with automatic installation.', it: 'La mia configurazione di terminale ed editor, con installazione automatica.' } },
    { dir: 'notes-bot', year: 2026, tier: 'minor', tag: ['Python', 'API'], link: 'github.com/yourname/notes-bot',
      desc: { en: 'Bot that collects your notes and sorts them by topic.', it: 'Bot che raccoglie gli appunti e li ordina per argomento.' } }
  ];

  App.TRASH_ITEMS = [
    { name: 'portfolio_v1_jquery.zip', size: '4.2 MB', date: '12/03/2023', note: { en: 'Too many gradients, deleted.', it: 'Troppi gradienti, eliminato.' } },
    { name: 'todo_final_FINAL_v3.txt', size: '1.8 KB', date: '09/11/2024', note: { en: 'Still unfinished.', it: 'Ancora incompiuto.' } },
    { name: 'ie6_support_hacks.css', size: '18 KB', date: '01/04/2022', note: { en: 'Thank goodness it is gone.', it: 'Meno male che non serve più.' } },
    { name: 'sleep_schedule.exe', size: '0 KB', date: '05/12/2026', note: { en: 'File not found.', it: 'File non trovato.' } }
  ];

  App.STR = {
    en: {
      skip: 'press any key or tap to skip',
      bootWinTitle: 'Starting Windows',
      bootWinSub: '© Redinn Corporation',
      boot: ['Starting the kernel', 'Mounting projects in /home/redinn', 'Loading profile', 'Starting the terminal', 'Preparing the desktop'],
      wallpaper: 'wallpaper',
      osLinux: 'Linux', osWin7: 'Win 7',
      eyebrow: 'Getting Started',
      lxEyebrow: 'session: visitor@redinn',
      wA: 'Welcome to ', wB: '',
      wP: 'Personal desktop & portfolio. Double-click desktop icons, use the Start menu, or open Windows Explorer to browse projects.',
      lxWP: 'Welcome to my personal Linux desktop. Explore my projects, check my profile, or open the terminal to poke around.',
      wBtnTerm: 'Command Prompt', wBtnProj: 'Open Projects (Explorer)', wBtnAbout: 'About Me',
      lxBtnTerm: 'Open terminal', lxBtnProj: 'See projects', lxBtnAbout: 'About Me',
      wDown: 'tip: click desktop icons · hover bottom-right corner for Aero Peek',
      lxDown: 'tip: click Activities or press Super/Alt+Space for the app launcher, or try the terminal',
      lxActivities: 'Activities', lxLauncherSearch: 'Type to search apps or commands…',
      dTerm: 'Command Prompt', dProj: 'Projects', dAbout: 'Computer', dContact: 'Contacts',
      dNotepad: 'Notepad', dSnake: 'Snake', dPers: 'Personalize', dRecycle: 'Recycle Bin',
      dTermLx: 'Terminal', dProjLx: 'Projects', dAboutLx: 'About', dContactLx: 'Contacts',
      dNotepadLx: 'Notes', dSnakeLx: 'Snake', dPersLx: 'Settings', dRecycleLx: 'Trash',
      tTerm: 'visitor@redinn: ~', tTermWin7: 'Administrator: C:\\Windows\\system32\\cmd.exe',
      tProj: '~/projects', tProjWin7: 'Projects',
      tAbout: 'about.txt', tAboutWin7: 'System',
      tContact: 'contacts.txt', tContactWin7: 'Contacts',
      tNotepad: 'Untitled - Notepad', tSnake: 'Snake', tPers: 'Personalization', tRecycle: 'Recycle Bin',
      close: 'Close', min: 'Minimize', max: 'Maximize',
      termInput: 'Type a command', filterLabel: 'Filter by technology',
      projSearch: 'Search Projects', projEmpty: 'No items match your search.',
      expOrganize: 'Organize', expFavs: 'Favorites', expLibs: 'Libraries', expComp: 'Computer',
      expDesktop: 'Desktop', expOpenBtn: 'Open project link', expRank: 'Ranking',
      tierAll: 'All', tier_favorite: 'Favorites', tier_secondary: 'Secondary', tier_minor: 'Minor',
      sysTitle: 'View basic information about your developer',
      sysEdition: 'Windows 7 Redinn Edition', sysCopyright: 'Service Pack 1 · Static HTML5 Kernel',
      sysSection: 'System',
      sysRoleLbl: 'Role:', sysPlaceLbl: 'Location:', sysBioLbl: 'Profile Summary',
      binEmptyBtn: 'Empty Recycle Bin', binRestoreMsg: 'These files are safely archived in nostalgia.',
      binIsEmpty: 'Recycle Bin is empty.', binColName: 'Name', binColSize: 'Size', binColDate: 'Date deleted',
      all: 'All', open: 'open', shut: 'close', code: 'Code: ', copy: 'copy', copied: '✓ copied', tryLabel: 'try:',
      aboutBio: 'About', aboutStack: 'Stack & tools', aboutProjBtn: 'Browse Projects →', aboutContactBtn: 'Get in touch',
      contactIntro: 'Have a project, an idea, or just want to say hi? Reach out anytime.',
      extLink: 'Open ↗', projCount: '{0} items', projCountOne: '1 item',
      smStart: 'Start', smSearch: 'Search programs and files', smNoMatch: 'No matching items',
      smAllProgs: 'All Programs', smBack: 'Back',
      smSwitchLinux: 'Switch to Linux', smSwitchWin7: 'Switch to Windows 7',
      smCrt: 'Retro CRT mode', smReboot: 'Restart', smCloseAll: 'Show desktop',
      smControlPanel: 'Personalize', smDocuments: 'About me', smProjects: 'Projects', smContacts: 'Contacts',
      trayHidden: 'Show hidden icons', trayNet: 'Redinn Fiber — Internet access', trayVol: 'Speakers (Desktop Audio)',
      volMute: 'Mute',
      npFileLoad: 'Load bio', npClear: 'Clear', npDownload: 'Save .txt', npCopy: 'Copy',
      npCopied: 'Copied!', npPlaceholder: 'Write your notes here… they are saved automatically in your browser.',
      npStats: '{0} lines · {1} chars',
      snScore: 'SCORE', snBest: 'BEST', snNew: 'Restart', snReady: 'Arrow keys / WASD or swipe to play', snOver: 'Game Over — press Restart',
      psStyle: 'Desktop operating system', psWall: 'Desktop Background & Window Color',
      psExtra: 'Display & language', psCrtLabel: 'Retro CRT monitor scanlines', psLangLabel: 'Interface language',
      psLinuxDesc: 'Classic GTK2-inspired panel, crisp borders, zsh prompt.',
      psWin7Desc: 'Authentic Windows 7 Aero Glass, Superbar, Explorer & Start Orb.',
      calMonths: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      calDays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      help: [
        'available commands:',
        '  about          who I am',
        '  projects       list of projects',
        '  contacts       how to reach me',
        '  neofetch       quick summary',
        '  ls / dir       folder contents',
        '  cat <file>     read a file',
        '  open <name>    open app (terminal, projects, about, contact, notepad, snake, personalize, recycle)',
        '  os <linux|win7> switch desktop style',
        '  theme <name>   change wallpaper (forest, mint, meadow, aurora)',
        '  lang <en|it>   switch language',
        '  crt            toggle retro CRT scanlines',
        '  fortune        a random quote',
        '  cowsay <text>  the cow speaks',
        '  clear / cls    clear the screen',
        '',
        'psst... hidden easter eggs: matrix, sl, coffee, uname, ver, ping, uptime, bsod, reboot'
      ],
      notFound: "'{0}' is not recognized as an internal or external command. Try help.",
      catUsage: 'usage: cat <file>', catMissing: 'cat: {0}: no such file',
      openUsage: 'usage: open <terminal|projects|about|contact|notepad|snake|personalize|recycle>',
      osUsage: 'usage: os <linux|win7>', osSet: 'desktop style: {0}',
      themeUsage: 'usage: theme <forest|mint|meadow|aurora>', wallSet: 'wallpaper: {0}',
      langUsage: 'usage: lang <en|it>', langSet: 'language: English',
      crtOn: 'CRT phosphor mode: ON', crtOff: 'CRT phosphor mode: OFF',
      matrixHint: 'Matrix mode active — press any key or click to exit.',
      rmJoke: 'Nice try! Deleting C:\\ ... 3 ... 2 ... 1 ... just kidding, this is static HTML.',
      konamiMsg: 'Konami Code unlocked! Retro CRT mode toggled.',
      sudo: 'visitor is not in the sudoers file. This incident will be reported.',
      cowDefault: 'moo',
      lsRoot: 'about.txt   projects/   contacts.txt   notepad.exe   snake.exe',
      nf: { name: 'name', role: 'role', place: 'location', stack: 'stack', projects: 'projects', wall: 'wallpaper', os: 'style' },
      fortunes: [
        'First make it work, then make it pretty, then make it fast.',
        'It works on my machine.',
        'The bug is always in the last place you look.',
        'A good commit is worth a thousand comments.',
        'If it looks too simple, you forgot an edge case.'
      ],
      hello: 'Welcome to {0}’s website. Type help for commands or click a shortcut above.',
      hint: 'Drag windows, resize from the corner, or snap them to screen edges (Aero Snap!).',
      hintMobile: 'Tap an icon in the taskbar to open a window.',
      noLink: 'No public link yet.',
      dEdit: 'Edit', tEdit: 'edit-content',
      edAbout: 'About', edProjects: 'Projects', edContact: 'Contact',
      edName: 'Name', edRole: 'Role', edPlace: 'Place', edBio: 'Bio', edBioHint: 'One paragraph per line.',
      edStack: 'Main tools (comma-separated)', edEmail: 'Email', edLinkHint: 'Write links without https://',
      edProjName: 'Folder name', edYear: 'Year', edTier: 'Ranking', edTags: 'Technologies (comma-separated)', edLink: 'Link', edDesc: 'Description',
      edAdd: '+ Add project', edUp: 'Move up', edDown: 'Move down', edDel: 'Delete', edSure: 'Sure?', edEmpty: 'No projects yet.',
      edSave: 'Download content.json', edReset: 'Discard changes', edCopy: 'Copy JSON',
      edDirty: 'Changes are only in this browser. Download content.json and replace it on your site to publish them.',
      edClean: 'No changes.', edSaved: 'Downloaded. Upload content.json to your site, replacing the old one.',
      edNoSave: 'Could not download the file. Copy the JSON below instead.',
      edCopied: 'JSON copied.',
      ctxTerm: 'Open Command Prompt', ctxNotepad: 'New Text Document', ctxSnake: 'Snake',
      ctxPers: 'Personalize', ctxClose: 'Show the desktop', ctxWall: 'Theme: {0}',
      ctxOs: 'Switch to {0}', ctxCrt: 'Toggle CRT mode', locale: 'en-GB'
    },
    it: {
      skip: 'premi un tasto o tocca per saltare',
      bootWinTitle: 'Avvio di Windows',
      bootWinSub: '© Redinn Corporation',
      boot: ['Avvio del kernel', 'Montaggio dei progetti in /home/redinn', 'Caricamento del profilo', 'Avvio del terminale', 'Preparazione del desktop'],
      wallpaper: 'sfondo',
      osLinux: 'Linux', osWin7: 'Win 7',
      eyebrow: 'Guida introduttiva',
      lxEyebrow: 'sessione: visitor@redinn',
      wA: 'Benvenuto da ', wB: '',
      wP: 'Desktop e portfolio personale. Fai doppio clic sulle icone sul desktop, usa il menu Start oppure apri Esplora risorse per vedere i progetti.',
      lxWP: 'Benvenuto sul mio desktop Linux personale. Esplora i progetti, scopri cosa uso tutti i giorni o apri il terminale.',
      wBtnTerm: 'Prompt dei comandi', wBtnProj: 'Apri Progetti (Esplora risorse)', wBtnAbout: 'About Me',
      lxBtnTerm: 'Apri terminale', lxBtnProj: 'Vedi i progetti', lxBtnAbout: 'About Me',
      wDown: 'dritta: clicca sulle icone · passa sull’angolo in basso a destra per Aero Peek',
      lxDown: 'dritta: clicca Attività in alto o prova il terminale per i comandi nascosti',
      lxActivities: 'Attività', lxLauncherSearch: 'Cerca app o strumenti…',
      dTerm: 'Prompt comandi', dProj: 'Progetti', dAbout: 'Computer', dContact: 'Contatti',
      dNotepad: 'Blocco note', dSnake: 'Snake', dPers: 'Personalizza', dRecycle: 'Cestino',
      dTermLx: 'Terminale', dProjLx: 'Progetti', dAboutLx: 'Chi sono', dContactLx: 'Contatti',
      dNotepadLx: 'Note', dSnakeLx: 'Snake', dPersLx: 'Opzioni', dRecycleLx: 'Cestino',
      tTerm: 'visitor@redinn: ~', tTermWin7: 'Amministratore: C:\\Windows\\system32\\cmd.exe',
      tProj: '~/progetti', tProjWin7: 'Progetti',
      tAbout: 'about.txt', tAboutWin7: 'Sistema',
      tContact: 'contatti.txt', tContactWin7: 'Contatti',
      tNotepad: 'Senza nome - Blocco note', tSnake: 'Snake', tPers: 'Personalizzazione', tRecycle: 'Cestino',
      close: 'Chiudi', min: 'Riduci a icona', max: 'Ingrandisci',
      termInput: 'Scrivi un comando', filterLabel: 'Filtra per tecnologia',
      projSearch: 'Cerca in Progetti', projEmpty: 'Nessun elemento corrisponde alla ricerca.',
      expOrganize: 'Organizza', expFavs: 'Preferiti', expLibs: 'Raccolte', expComp: 'Computer',
      expDesktop: 'Desktop', expOpenBtn: 'Apri repository', expRank: 'Classifica',
      tierAll: 'Tutti', tier_favorite: 'Preferiti', tier_secondary: 'Secondari', tier_minor: 'Minoritari',
      sysTitle: 'Visualizza informazioni di base sul tuo sviluppatore',
      sysEdition: 'Windows 7 Redinn Edition', sysCopyright: 'Service Pack 1 · Kernel HTML5 Statico',
      sysSection: 'Sistema',
      sysRoleLbl: 'Ruolo:', sysPlaceLbl: 'Posizione:', sysBioLbl: 'Profilo',
      binEmptyBtn: 'Svuota Cestino', binRestoreMsg: 'Questi file sono conservati con cura nella nostalgia.',
      binIsEmpty: 'Il Cestino è vuoto.', binColName: 'Nome', binColSize: 'Dimensione', binColDate: 'Data eliminazione',
      all: 'Tutti', open: 'apri', shut: 'chiudi', code: 'Codice: ', copy: 'copia', copied: '✓ copiato', tryLabel: 'prova:',
      aboutBio: 'Presentazione', aboutStack: 'Stack e strumenti', aboutProjBtn: 'Sfoglia progetti →', aboutContactBtn: 'Contattami',
      contactIntro: 'Hai un progetto, un’idea o vuoi semplicemente fare un saluto? Scrivimi quando vuoi.',
      extLink: 'Apri ↗', projCount: '{0} elementi', projCountOne: '1 elemento',
      smStart: 'Start', smSearch: 'Cerca programmi e file', smNoMatch: 'Nessun risultato trovato',
      smAllProgs: 'Tutti i programmi', smBack: 'Indietro',
      smSwitchLinux: 'Passa a Linux', smSwitchWin7: 'Passa a Windows 7',
      smCrt: 'Effetto CRT retrò', smReboot: 'Riavvia', smCloseAll: 'Mostra desktop',
      smControlPanel: 'Personalizza', smDocuments: 'Chi sono', smProjects: 'Progetti', smContacts: 'Contatti',
      trayHidden: 'Mostra icone nascoste', trayNet: 'Fibra Redinn — Accesso a Internet', trayVol: 'Altoparlanti (Audio desktop)',
      volMute: 'Disattiva audio',
      npFileLoad: 'Carica bio', npClear: 'Svuota', npDownload: 'Salva .txt', npCopy: 'Copia',
      npCopied: 'Copiato!', npPlaceholder: 'Scrivi qui i tuoi appunti… vengono salvati in automatico nel browser.',
      npStats: '{0} righe · {1} caratteri',
      snScore: 'PUNTI', snBest: 'RECORD', snNew: 'Ricomincia', snReady: 'Frecce / WASD o scorri per giocare', snOver: 'Game Over — premi Ricomincia',
      psStyle: 'Sistema operativo desktop', psWall: 'Sfondo del desktop e colore finestre',
      psExtra: 'Schermo e lingua', psCrtLabel: 'Scanline monitor CRT retrò', psLangLabel: 'Lingua interfaccia',
      psLinuxDesc: 'Pannello stile GTK2 classico, bordi nitidi e prompt zsh.',
      psWin7Desc: 'Vero Windows 7 Aero Glass, Superbar, Esplora risorse e Start Orb.',
      calMonths: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
      calDays: ['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'],
      help: [
        'comandi disponibili:',
        '  about          chi sono',
        '  projects       elenco dei progetti',
        '  contacts       come trovarmi',
        '  neofetch       riepilogo',
        '  ls / dir       contenuto della cartella',
        '  cat <file>     leggi un file',
        '  open <nome>    apri app (terminal, projects, about, contact, notepad, snake, personalize, recycle)',
        '  os <linux|win7> cambia stile desktop',
        '  theme <nome>   cambia sfondo (forest, mint, meadow, aurora)',
        '  lang <en|it>   cambia lingua',
        '  crt            attiva/disattiva effetto CRT retrò',
        '  fortune        una frase a caso',
        '  cowsay <testo> la mucca parla',
        '  clear / cls    pulisci lo schermo',
        '',
        'psst... chicche nascoste: matrix, sl, coffee, uname, ver, ping, uptime, bsod, reboot'
      ],
      notFound: "'{0}' non è riconosciuto come comando interno o esterno. Prova help.",
      catUsage: 'uso: cat <file>', catMissing: 'cat: {0}: file non trovato',
      openUsage: 'uso: open <terminale|progetti|about|contatti|notepad|snake|personalize|recycle>',
      osUsage: 'uso: os <linux|win7>', osSet: 'stile desktop: {0}',
      themeUsage: 'uso: theme <forest|mint|meadow|aurora>', wallSet: 'sfondo: {0}',
      langUsage: 'uso: lang <en|it>', langSet: 'lingua: italiano',
      crtOn: 'Modalità CRT retrò: ATTIVA', crtOff: 'Modalità CRT retrò: DISATTIVA',
      matrixHint: 'Modalità Matrix attiva — premi un tasto o clicca per uscire.',
      rmJoke: 'Bel tentativo! Eliminazione di C:\\ ... 3 ... 2 ... 1 ... scherzavo, è tutto HTML statico.',
      konamiMsg: 'Konami Code sbloccato! Modalità CRT retrò attivata/disattivata.',
      sudo: 'visitor non è nel file sudoers. Questo incidente verrà segnalato.',
      cowDefault: 'muu',
      lsRoot: 'about.txt   progetti/   contatti.txt   notepad.exe   snake.exe',
      nf: { name: 'nome', role: 'ruolo', place: 'base', stack: 'stack', projects: 'progetti', wall: 'sfondo', os: 'stile' },
      fortunes: [
        'Prima fai funzionare, poi fai bello, poi fai veloce.',
        'Funziona sulla mia macchina.',
        'Il bug è sempre nell’ultimo posto in cui guardi.',
        'Un buon commit vale più di mille commenti.',
        'Se sembra troppo semplice, hai dimenticato un caso limite.'
      ],
      hello: 'Benvenuto sul sito di {0}. Scrivi help per i comandi o usa i pulsanti in alto.',
      hint: 'Trascina le finestre, ridimensionale dall’angolo o portale ai bordi per affiancarle (Aero Snap!).',
      hintMobile: 'Tocca un’icona nella barra in basso per aprire una finestra.',
      noLink: 'Nessun link pubblico per ora.',
      dEdit: 'Modifica', tEdit: 'modifica-contenuti',
      edAbout: 'Chi sono', edProjects: 'Progetti', edContact: 'Contatti',
      edName: 'Nome', edRole: 'Ruolo', edPlace: 'Luogo', edBio: 'Presentazione', edBioHint: 'Un paragrafo per riga.',
      edStack: 'Strumenti principali (separati da virgola)', edEmail: 'Email', edLinkHint: 'Scrivi i link senza https://',
      edProjName: 'Nome cartella', edYear: 'Anno', edTier: 'Classifica', edTags: 'Tecnologie (separate da virgola)', edLink: 'Link', edDesc: 'Descrizione',
      edAdd: '+ Aggiungi progetto', edUp: 'Sposta su', edDown: 'Sposta giù', edDel: 'Elimina', edSure: 'Sicuro?', edEmpty: 'Ancora nessun progetto.',
      edSave: 'Scarica content.json', edReset: 'Annulla modifiche', edCopy: 'Copia JSON',
      edDirty: 'Le modifiche sono solo in questo browser. Scarica content.json e sostituiscilo sul tuo sito per pubblicarle.',
      edClean: 'Nessuna modifica.', edSaved: 'Scaricato. Carica content.json sul tuo sito al posto del vecchio.',
      edNoSave: 'Download non riuscito. Copia invece il JSON qui sotto.',
      edCopied: 'JSON copiato.',
      ctxTerm: 'Apri Prompt dei comandi', ctxNotepad: 'Nuovo documento di testo', ctxSnake: 'Snake',
      ctxPers: 'Personalizza', ctxClose: 'Mostra desktop', ctxWall: 'Sfondo: {0}',
      ctxOs: 'Passa a {0}', ctxCrt: 'Effetto CRT retrò', locale: 'it-IT'
    }
  };

  App.WALLS = {
    aurora: { en: 'Windows 7 Harmony', it: 'Windows 7 Harmony', sw: 'linear-gradient(135deg,#093f7a,#55cced)' },
    forest: { en: 'Forest', it: 'Bosco', sw: 'linear-gradient(135deg,#0b291e,#1f6e4d)' },
    mint: { en: 'Mint', it: 'Menta', sw: 'linear-gradient(135deg,#2b7b61,#a9dfb0)' },
    meadow: { en: 'Meadow', it: 'Prato', sw: 'linear-gradient(135deg,#1e5921,#8ec044)' }
  };
  App.WALL_ALIAS = { bosco: 'forest', menta: 'mint', prato: 'meadow', win7: 'aurora', aero: 'aurora', harmony: 'aurora' };

  /* Icone minimal Linux */
  App.ICONS = {
    term: '<svg viewBox="0 0 24 24"><path d="M5 8l5 4-5 4"/><path d="M12 17h7"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    notepad: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
    snake: '<svg viewBox="0 0 24 24"><path d="M5 17h9a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h7"/><circle cx="18" cy="5" r="1.4" fill="currentColor" stroke="none"/></svg>',
    pers: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
    recycle: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M12 13a2 2 0 0 1 4 0v3"/></svg>'
  };

  /* Icone dettagliate Windows 7 Aero (3D lucide) */
  App.ICONS_WIN7 = {
    folder: '<svg viewBox="0 0 48 48"><defs><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe88e"/><stop offset="1" stop-color="#d89718"/></linearGradient><linearGradient id="ff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff5ba"/><stop offset=".45" stop-color="#ffd556"/><stop offset="1" stop-color="#e39914"/></linearGradient></defs><path fill="url(#fb)" stroke="#9e6609" stroke-width="1.3" d="M5 10c0-1.6 1.3-3 3-3h10.5l3.5 3.5H40c1.7 0 3 1.3 3 3v22c0 1.7-1.3 3-3 3H8c-1.7 0-3-1.3-3-3V10z"/><rect x="9" y="13" width="30" height="15" rx="1.5" fill="#fff" stroke="#c8ced4" stroke-width=".8"/><path fill="url(#ff)" stroke="#a36a0c" stroke-width="1.3" d="M4 17.5h40c1.2 0 2 1 1.8 2.2l-3 16.5c-.3 1.3-1.3 2.3-2.6 2.3H7.8c-1.3 0-2.3-1-2.6-2.3l-3-16.5C2 18.5 2.8 17.5 4 17.5z"/><path fill="#fff" opacity=".42" d="M5.5 19h37l-.4 3.5H5.9z"/></svg>',
    user: '<svg viewBox="0 0 48 48"><defs><linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ae2ff"/><stop offset=".5" stop-color="#228ce0"/><stop offset="1" stop-color="#0d4e9c"/></linearGradient><linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6b7c"/><stop offset="1" stop-color="#212c36"/></linearGradient></defs><rect x="4" y="6" width="40" height="28" rx="3" fill="url(#fr)" stroke="#141c24" stroke-width="1.4"/><rect x="7" y="9" width="34" height="22" rx="1.2" fill="url(#pc)"/><path fill="#fff" opacity=".28" d="M7 9h34v10L7 25z"/><circle cx="24" cy="17" r="4.2" fill="#fff"/><path fill="#fff" d="M16 28.5c0-3.8 3.6-6.2 8-6.2s8 2.4 8 6.2z"/><path fill="#9eb0c2" stroke="#3b4b5c" stroke-width="1.1" d="M19 34h10l2.5 5.5h-15z"/><rect x="14" y="39.5" width="20" height="2.8" rx="1.4" fill="#5e7287" stroke="#283542" stroke-width="1"/></svg>',
    mail: '<svg viewBox="0 0 48 48"><defs><linearGradient id="em" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c6dcf2"/></linearGradient><linearGradient id="ef" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#69c6ff"/><stop offset="1" stop-color="#196bc2"/></linearGradient></defs><rect x="4" y="10" width="40" height="28" rx="3" fill="url(#em)" stroke="#486e94" stroke-width="1.4"/><path fill="url(#ef)" d="M5.5 12L24 25.5 42.5 12v-.8c0-.6-.5-1-1-1H6.5c-.6 0-1 .4-1 1z"/><path fill="none" stroke="#6f93b8" stroke-width="1.5" d="M5 37l13-12M43 37L30 25"/><path fill="none" stroke="#185ea3" stroke-width="1.6" d="M5 11.5L24 26l19-14.5"/></svg>',
    term: '<svg viewBox="0 0 48 48"><defs><linearGradient id="cm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4e5d6e"/><stop offset="1" stop-color="#1c232b"/></linearGradient></defs><rect x="4" y="7" width="40" height="34" rx="3" fill="url(#cm)" stroke="#11171e" stroke-width="1.4"/><rect x="6" y="9" width="36" height="5" rx="1" fill="#639ce0"/><rect x="7" y="16" width="34" height="22" rx="1" fill="#080a0d"/><path fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M11 21l6 4.5-6 4.5"/><path fill="none" stroke="#e4e9ef" stroke-width="2.6" stroke-linecap="round" d="M21 30h9"/></svg>',
    notepad: '<svg viewBox="0 0 48 48"><defs><linearGradient id="np" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5e4f5"/></linearGradient><linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ec2f5"/><stop offset="1" stop-color="#1c69ab"/></linearGradient></defs><rect x="8" y="6" width="32" height="36" rx="2.5" fill="url(#np)" stroke="#4c6e91" stroke-width="1.4"/><rect x="8" y="6" width="32" height="8.5" rx="2" fill="url(#nb)"/><path stroke="#7c9cbd" stroke-width="1.8" stroke-linecap="round" d="M13 20h22M13 26h22M13 32h15"/><circle cx="15" cy="10.2" r="1.4" fill="#fff"/><circle cx="24" cy="10.2" r="1.4" fill="#fff"/><circle cx="33" cy="10.2" r="1.4" fill="#fff"/></svg>',
    snake: '<svg viewBox="0 0 48 48"><rect x="5" y="5" width="38" height="38" rx="6" fill="#e6f5e6" stroke="#3c8a47" stroke-width="1.4"/><path fill="none" stroke="#289e46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M13 33h16a5 5 0 0 0 0-10H19a5 5 0 0 1 0-10h14"/><circle cx="34" cy="13" r="3.5" fill="#186b2d"/><circle cx="35" cy="12" r="1" fill="#fff"/><circle cx="14" cy="23" r="3.5" fill="#e0463c"/></svg>',
    pers: '<svg viewBox="0 0 48 48"><defs><linearGradient id="pr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee2ff"/><stop offset=".5" stop-color="#288be0"/><stop offset="1" stop-color="#6bc948"/></linearGradient></defs><rect x="5" y="7" width="38" height="29" rx="3" fill="#dee9f5" stroke="#456b91" stroke-width="1.4"/><rect x="8" y="10" width="32" height="22" rx="1.5" fill="url(#pr)"/><circle cx="34" cy="34" r="9" fill="#fff" stroke="#366da3" stroke-width="1.6"/><path fill="#f36538" d="M34 27a7 7 0 0 1 7 7h-7z"/><path fill="#31a8e0" d="M34 41a7 7 0 0 1-7-7h7z"/><path fill="#84c441" d="M27 34a7 7 0 0 1 7-7v7z"/></svg>',
    recycle: '<svg viewBox="0 0 48 48"><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8e9f8"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#9cb9d4"/></linearGradient></defs><path fill="url(#rb)" stroke="#4f7296" stroke-width="1.4" d="M12 14h24l-3.2 27.5c-.2 1.4-1.3 2.5-2.7 2.5H17.9c-1.4 0-2.5-1.1-2.7-2.5z"/><ellipse cx="24" cy="14" rx="12" ry="3.2" fill="#e6f2fc" stroke="#4f7296" stroke-width="1.4"/><path fill="#5ea7e3" opacity=".55" d="M15 20h18l-2 19H17z"/><path fill="#2d8739" d="M21 26l3-3.5 3 3.5h-2v5h-2v-5z"/></svg>',
    edit: '<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="5" fill="#e6f2d8" stroke="#538f34" stroke-width="1.4"/><path fill="#f5c042" stroke="#9e6d10" stroke-width="1.3" d="M12 33l1.8-6L30 10.5l4.5 4.5L18 31.2z"/><path fill="#455a64" d="M12 33l4.5-1.5-3-3z"/></svg>'
  };

  App.CAP_ICONS = {
    min: '<svg viewBox="0 0 12 12"><rect x="2" y="8.2" width="8" height="2" rx=".3"/></svg>',
    max: '<svg viewBox="0 0 12 12"><path d="M1.8 1.8h8.4v8.4H1.8V1.8zm1.6 2.2v4.6h5.2V4H3.4z"/></svg>',
    close: '<svg viewBox="0 0 12 12"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  };

  App.$ = function (s, r) { return (r || document).querySelector(s); };
  App.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  App.el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  App.safe = function (fn) { try { return fn(); } catch (e) { return null; } };

  App.lang = 'en';
  App.tr = function (k) { return App.STR[App.lang][k]; };
  App.fmt = function (k, a) { return String(App.STR[App.lang][k]).replace('{0}', a); };
  App.pick = function (o) { return o[App.lang]; };

  App.txt = function (v, d) { return typeof v === 'string' ? v : d; };
  App.strs = function (v, d) { return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : d; };
  App.pair = function (v, d) { return { en: App.txt(v && v.en, d.en), it: App.txt(v && v.it, d.it) }; };
  App.cleanLink = function (x) { return String(x || '').replace(/\s+/g, '').replace(/^https?:\/\//i, ''); };
  App.lines = function (v) { return v.split('\n').map(function (x) { return x.trim(); }).filter(Boolean); };
  App.csv = function (v) { return v.split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
})();
