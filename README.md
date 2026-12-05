# Sito di Redinn

Un sito statico in stile desktop environment (**Windows 7 Aero** completo di default, con tema **Linux retrò** attivabile al volo): nessun server, nessun account da collegare, nessuna dipendenza da servizi esterni (a parte Google Fonts). Funziona su qualsiasi hosting statico.

## Cosa c'è nella cartella

- `index.html`: struttura HTML principale (con sfondo Harmony vettoriale, Gadget Orologio analogico, Esplora risorse e Cestino).
- `content.json`: i tuoi testi (chi sono, progetti, contatti, in inglese e italiano). È l'unico file che cambi di solito.
- `css/`:
  - `base.css`: variabili, sfondi, barra superiore Linux, icone desktop, welcome card e dock.
  - `windows.css`: stile finestre, Esplora risorse, vista Sistema, Blocco note, Prato fiorito, Cestino, Personalizza ed editor `#admin`.
  - `themes.css`: tema pixel-faithful **Windows 7 Aero** (boot "Starting Windows", cornici glass con riflessi, icone a colori Win 7, Superbar con Start Orb, System Tray con mixer volume e calendario, Aero Peek, Menu Start ricercabile) ed effetti CRT / BSOD / Kernel Panic.
- `js/`:
  - `data.js`: contenuti di fallback, dizionario EN/IT (`STR`), icone Linux e Windows 7, temi e helper DOM.
  - `render.js`: rendering di identità, icone desktop, Esplora risorse, vista Sistema (`Computer`), e contatti.
  - `apps.js`: mini-app interattive (**Blocco note**, **Prato fiorito / Minesweeper**, **Cestino**, **Personalizza**, **Gadget Orologio**).
  - `wm.js`: window manager (drag, resize, snap ai bordi, selezione rettangolare sul desktop, Aero Peek, Menu Start, flyout calendario/volume).
  - `terminal.js`: terminale interattivo (`cmd.exe` in Windows 7 / `zsh` in Linux) ed easter egg (`matrix`, `sl`, `coffee`, `bsod`, `crt`, `os linux`, `uname`, `ping`, `uptime`, `reboot`...).
  - `editor.js`: pannello `#admin` con bozza in `localStorage` ed esportazione JSON.
  - `app.js`: inizializzazione, animazione di boot e Konami Code (`↑ ↑ ↓ ↓ ← → ← → B A`).

## Metterlo online (gratis)

1. **Netlify Drop**: vai su app.netlify.com/drop e trascina l'intera cartella.
2. **Cloudflare Pages**: crea un progetto con "Direct upload" e carica la cartella.
3. **GitHub Pages**: carica l'intera cartella in un repository e attiva Pages dal branch principale.

## Modificare i contenuti

**Con il pannello (`#admin`)**

1. Apri il sito aggiungendo `#admin` all'URL (`https://tuosito.it/#admin`).
2. Apri l'icona con la matita e modifica Chi sono, Progetti e Contatti in inglese e italiano.
3. Premi **Scarica content.json** e sostituisci il file sul tuo hosting.

**A mano**: modifica direttamente `content.json`. Ogni progetto supporta il campo `"tier"` con i valori `"favorite"` (Preferiti), `"secondary"` (Secondari) o `"minor"` (Minoritari) per ordinare la classifica nella sezione Progetti.

## Provarlo sul tuo computer

Avvia un server statico nella cartella del progetto:

```
python3 -m http.server 8000
```

e apri http://localhost:8000.
