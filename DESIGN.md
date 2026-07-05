# SoleUp — DESIGN.md

> Guida di design per il front-end (web app Next.js + extension). Colori, tipografia, spaziature,
> componenti, animazioni, layout. Obiettivo estetico: **dark, vitale, morbido, premium, calmo.**
> ⚠️ Il **brand** (identità SoleUp) è separato dall'**acquario** (tema mutevole): vedi §2.
> Il protagonista è l'esercizio e il suo beneficio; l'acquario è un tema di supporto.
>
> **Lingua prodotto = INGLESE** (UI/copy/landing); i documenti restano in italiano (vedi CLAUDE.md §Lingua).
> **Fonte di verità dei token = codice:** `shared/src/design/tokens.ts` (+ `theme.css`). Le tabelle
> qui sotto rispecchiano quei valori — se diverge, vince il codice.
> **Riferimenti visivi:** 4 prototipi HTML in `design/prototypes/` — _SoleUp Landing / Dashboard /
> World / Extension_. Layout, colori e animazioni **già replicati** nello stack reale.
>
> 🟩 **Stato implementazione (2026-06-17): questo design è COSTRUITO.** Token in `tokens.ts`+`theme.css`;
> acquario/pesci in `shared/src/worlds/aquarium/` (24 abitanti SVG, validati a vista); landing replicata
> dal prototipo (con le 2 correzioni: niente testimonianze finte, "Free plan — no credit card"); extension
> popup e app privata (Dashboard/World/Stats/Settings) costruiti e validati a vista (render headless in
> `design/preview/`). Dettagli e TODO residui in CLAUDE.md §Stato. ⚠️ **No Tailwind**: i token sono
> applicati via custom property CSS (`theme.css`) + `style` inline nei componenti React.

---

## 1. Principi di design

1. **Calmo, non aggressivo** — l'app appare mentre la gente lavora. Inviti gentili, mai allarmi.
2. **Frizione minima** — il momento esercizio si gestisce in pochi secondi (idealmente 0 click).
3. **Premium ma caldo** — strumento serio per adulti in ufficio, ma l'acquario dà calore.
4. **Coerenza extension ↔ web** — stessi colori brand, stesso acquario, stessi pesci: un unico brand.
5. **Il movimento ha senso** — le animazioni raccontano qualcosa (acqua che si pulisce = progresso),
   mai decorative e basta. Lente e fluide, mai nervose.
6. **L'esercizio è il prodotto, l'acquario è l'incentivo** — l'acquario decora e fidelizza, ma non
   è mai l'eroe. Nelle pagine pubbliche e nell'onboarding parla prima il beneficio (energia/focus/
   schiena) e l'esercizio; l'acquario viene dopo, di supporto. Mai invertire.

---

## 2. Palette colori

> **Principio di separazione.** Esistono due gruppi distinti:
>
> - **BRAND** = l'identità permanente di SoleUp (energia/movimento/salute). Usato per UI, bottoni,
>   link, accenti in TUTTA l'app. **Non dipende dall'acquario** → resta valido anche con mondi futuri.
> - **WORLD / Acquario** = colori del tema-mondo, usati SOLO dentro il componente acquario (§7).
>   Quando si aggiungerà un mondo nuovo (es. formicaio = toni terra/ambra), cambieranno SOLO questi
>   token, senza toccare il brand.
>
> Visivamente brand e acquario sono parenti (entrambi teal-dark) ma concettualmente separati: il
> brand è "teal-vitalità" (significa energia), l'acquario è "teal-acqua" (significa acqua).

### BRAND — Sfondi (dark, permanenti)

| Token         | Hex                      | Uso                                 |
| ------------- | ------------------------ | ----------------------------------- |
| `bg-deep`     | `#0A1F2B`                | Sfondo principale app               |
| `bg-base`     | `#0C2430`                | Sfondo base superfici / pannelli    |
| `bg-elevated` | `#0E2A2E`                | Card, popup, superfici sopraelevate |
| `bg-glass`    | `rgba(255,255,255,0.04)` | Overlay leggeri / vetro             |

### BRAND — Primario (teal-vitalità = energia/movimento, NON "acqua")

| Token          | Hex       | Uso                                                              |
| -------------- | --------- | ---------------------------------------------------------------- |
| `brand`        | `#2DD4BF` | Colore primario del brand: bottoni primari, link, accenti, focus |
| `brand-bright` | `#5EEAD4` | Highlight, bagliori, stati attivi                                |
| `brand-deep`   | `#0D9488` | Bordi, stati premuti, profondità                                 |

### BRAND — Accento caldo (ricompense / energia / sole)

| Token          | Hex       | Uso                                                                            |
| -------------- | --------- | ------------------------------------------------------------------------------ |
| `coral`        | `#FF8A5B` | Celebrazioni, sblocchi, CTA secondarie energiche; anche colore badge extension |
| `coralPressed` | `#FF6B3A` | Stato premuto del corallo                                                      |
| `sun`          | `#FFC861` | Bagliori di ricompensa, "+1 pausa", momenti positivi                           |

### WORLD / Acquario (SOLO dentro il componente acquario, §7 — oggetto `aquarium` in tokens.ts)

| Token        | Hex       | Uso                                                         |
| ------------ | --------- | ----------------------------------------------------------- |
| `waterClear` | `#2DD4BF` | Acqua limpida (stato pulito)                                |
| `waterGlow`  | `#5EEAD4` | Riflessi/raggi di luce nell'acqua                           |
| `waterMurky` | `#3A5A56` | Acqua torbida (skip / pre-pulizia) — spento, mai allarmante |
| `tankTop`    | `#0D1E2A` | Gradiente vasca (alto)                                      |
| `tankMid`    | `#091824` | Gradiente vasca (centro)                                    |
| `tankBottom` | `#061520` | Gradiente vasca (fondo)                                     |

> Nota: `waterClear` coincide oggi col `brand` per armonia, ma sono token separati → cambiando
> mondo si tocca solo il blocco `aquarium`/WORLD, mai il brand.

### BRAND — Testo

| Token       | Hex       | Uso                                                    |
| ----------- | --------- | ------------------------------------------------------ |
| `text-high` | `#EAF6F4` | Titoli, testo primario (bianco-acqua, non bianco puro) |
| `text-mid`  | `#9DB8B5` | Testo secondario, label                                |
| `text-low`  | `#5E7B78` | Hint, disabilitati, didascalie                         |

### BRAND — Stati (mai rosso aggressivo)

| Token          | Hex       | Uso                                                       |
| -------------- | --------- | --------------------------------------------------------- |
| `positive`     | `#5EEAD4` | Successo, costanza, completato                            |
| `neutral-down` | `#6B8A86` | Skip / incostanza — grigio-azzurro spento, NON allarmante |
| `warning`      | `#FFC861` | Avvisi soft                                               |

> Regola: **niente rosso** per gli skip/fallimenti. La conseguenza è "acqua più torbida" e toni
> spenti, mai colori d'allarme. L'asimmetria è a favore del positivo.

---

## 3. Tipografia

- **Font:** sans-serif geometrico e morbido. Consigliati: **Inter** (UI/testo) + opzionale un
  display arrotondato per i numeri-hero (es. **Nunito** / **Sora**).
- **Scala (rem):**
  - Display (metrica hero): 40 / 32, weight 700-800
  - H1: 28 · H2: 22 · H3: 18 — weight 700
  - Body: 16 · Small: 14 · Caption: 12 — weight 400-500
- **Numeri delle statistiche:** grandi, in evidenza, weight alto (è il "wow" stile app-spese).
- Line-height generoso (1.4-1.6), leggibilità prima di tutto.

---

## 4. Spaziatura, raggi, ombre

- **Spacing base:** scala 4px (4, 8, 12, 16, 24, 32, 48).
- **Border radius:** generosi e morbidi — `sm 8px`, `md 12px`, `lg 16px`, `xl 24px`,
  `full 9999px` (bottoni a pillola, badge). Niente spigoli vivi (look clinico = vietato).
- **Ombre:** soft e diffuse, su dark usa bagliori (glow) leggeri color `brand` invece di ombre nere
  dure. Es. ricompensa = glow `coral`/`sun`.
- **Bordi:** sottili `1px` `rgba(255,255,255,0.06)` per separare le superfici.

---

## 5. Componenti chiave

### Bottoni

- **Primario:** fill `brand`, testo `bg-deep`, pillola, hover → `brand-bright`. Per CTA principali.
- **Secondario:** outline `brand` su trasparente, testo `brand`.
- **Ghost/Salta:** testo `text-mid`, nessun fill — discreto, piccolo (per "Salta" nel popup).
- **Ricompensa/celebrazione:** fill caldo `coral` (solo nei momenti positivi).

### Card / pannelli

- Sfondo `bg-elevated`, radius `lg/xl`, bordo sottile, padding 16-24.
- Le card statistiche mostrano il numero grande + label + variazione (↑ `positive` / ↓ `neutral-down`).

### Badge / chip

- Pillola `full`, testo `caption`, sfondo glass. Es. progresso "3/8 oggi" sull'icona extension.

### Acquario (componente cardine, condiviso web↔extension)

Vedi sezione 7.

---

## 6. Animazioni & micro-interazioni

- **Acqua che si pulisce:** transizione dall'alto verso il basso, durata = durata timer; easing
  lineare/dolce. È l'animazione centrale.
- **Pesci:** moto lento e organico (oscillazione sinusoidale), velocità ↑ quando l'acqua è limpida.
- **Rep tick:** a ogni ripetizione una bollicina che sale + leggero guizzo del pesce.
- **Countdown start:** "3 · 2 · 1" con scale-in/out morbido prima dell'avvio del timer.
- **Celebrazione completamento:** burst di bollicine + glow `sun`/`coral` + il messaggio sale con
  fade. Breve (~1,2s), poi il popup si chiude da solo.
- **Sblocco abitante:** il nuovo pesce entra nuotando dal bordo + etichetta "Nuovo abitante".
- **Ritorno pesci:** i pesci spariti rientrano gradualmente con fade-in.
- **Regola:** tutto fluido e lento (200-600ms per le micro, più lungo per acqua/pesci). Mai scatti.

---

## 7. L'Acquario — specifica visiva

**Vista:** sezione laterale di un acquario, fondale `bg-deep`, vetro implicito, luce soffusa
dall'alto. Su mobile/popup occupa la larghezza piena del contenitore.

**Stati dell'acqua (limpidezza):**

- `limpido` → tinta `water-clear`/`water-glow`, trasparente, pesci attivi, leggeri raggi di luce.
- `torbido` → tinta `water-murky`, opaca, pesci lenti, visibilità ridotta. (Stato di partenza
  esercizio e stato "incostanza".)
- Transizione pulizia: gradiente che scende dall'alto (limpido) verso il basso (torbido che svanisce).

**Abitanti:** pesci/coralli/piante sbloccabili. Stile illustrato morbido, palette coerente
(teal/aqua + accenti caldi per le specie "speciali"). Spariscono (fade-out) con l'incostanza,
rientrano con la ripresa.

**Variante cibo:** scatola/dispenser in alto che si svuota; granuli che cadono; pesci che salgono.

**Modularità ("Mondo"):** l'acquario è la prima istanza del concetto astratto Mondo (vedi
CLAUDE.md §7). Il componente riceve: `worldType`, `clarity` (0-1), `inhabitants[]`, `mode`
('clean' | 'feed'), `progress` (0-1, pilotato dal timer). Deve essere agnostico così i mondi
futuri (formicaio, giardino) implementano la stessa interfaccia.

---

## 8. Layout — Extension (popup in un angolo)

- **Dimensione:** piccola, ancorata a un angolo (es. basso-destra). Larghezza ~280-320px.
- **Contenuto (caso normale, 0 click):**
  1. Mini-acquario torbido in cima.
  2. Countdown "3·2·1" → poi timer attivo: acqua che si pulisce + reps "12/30" + onda di ritmo.
  3. In basso a sx, piccolo e discreto: link **Salta**. Niente "Inizia".
  4. A fine: acquario limpido + "Acquario pulito! +1 pausa 🌊" → auto-chiusura.
- **Icona barra estensioni:** mostra badge progresso giorno (es. "3/8").
- Tono visivo identico alla web app (stessi colori/acquario).

---

## 9. Layout — Web app (Next.js)

### Pagine pubbliche (SEO, possono avere sezioni più luminose ma restano dark-brand)

- **Home/Landing:** ⚠️ **l'eroe della pagina è il PROBLEMA + il BENEFICIO, NON l'acquario.**
  - **Hero:** problema sentito ("Stai seduto 8 ore al giorno: stanco, intontito, schiena a pezzi")
    - promessa semplice ("Un paio di minuto ogni ora, dalla tua sedia → più energia e focus") + visual
      dell'esercizio (i talloni) + CTA "Aggiungi a Chrome" / "Inizia gratis".
  - **Come funziona** (3 step): ti ricorda → fai i talloni 1 min → ti senti meglio.
  - **Credibilità:** la scienza (soleo, studi) in forma semplice.
  - **Benefici:** energia, focus, meno mal di schiena, circolazione.
  - **Solo dopo, come supporto:** sezione "resta costante senza sforzo — il tuo acquario cresce
    con te" → l'acquario è un **accenno di contorno** che differenzia, NON un acquario gigante a
    tutto schermo nell'hero.
  - Prova sociale; CTA finale.
- **Prezzi (Pricing):** 3 piani (Settimanale con trial 3gg / Annuale evidenziato "best value" / Lifetime).
  Confronto Free vs Pro. ⚠️ Free **meno generoso**: timer/reminder + dashboard del giorno + stats 7gg +
  3 pesci; il resto è Pro.
- ⚠️ **Niente pagine `/science` o `/guide` SEPARATE** (decisione 2026-06-17). MA la **scienza resta come
  SEZIONE della landing** (`#science`, com'è nel prototipo `SoleUp Landing.dc.html`): il link "Science" nel
  menu fa scroll a quella sezione. Le pagine pubbliche con URL proprio sono solo **Landing + Pricing + Login**.
- **La landing va replicata IDENTICA al prototipo**, con 2 sole correzioni imposte da CLAUDE.md:
  (1) **rimuovere la sezione testimonianze finte** (3 recensioni inventate → vietate finché non reali);
  (2) hero: "Free plan — no credit card" invece di "Free forever / No signup needed" (la web app richiede
  login gratuito; l'estensione resta usabile in ospite). Sezioni landing: Nav · Hero(video) · How it works ·
  Science · Benefits · Retention/World · CTA · Footer.

### Pagine private (⚠️ richiedono LOGIN — gratis ma obbligatorio)

- **Dashboard:** acquario grande al centro; metrica-hero del giorno in grande; progresso verso il
  prossimo sblocco; riepilogo rapido.
- **Stats:** toggle settimana/mese/anno; grafici; card "hai guadagnato"; tasso completamento;
  confronto col periodo precedente. **Free = solo ultimi 7 giorni; mese/anno+confronti = Pro.**
- **World (Acquario/Collezione):** griglia abitanti (sbloccati + da sbloccare con soglia); selettore
  "mondo attivo"; rinomina. **Free = primi 3 pesci; collezione completa + temi/slot = Pro.**
- **Settings (Impostazioni):** frequenza, durata, orari di lavoro, notifiche; account; **abbonamento +
  "passa a Pro"**; **collega estensione**; disclaimer.

**Struttura visiva:** sidebar/nav scura, contenuto su `bg-base`, card `bg-elevated`. Ampi spazi,
numeri grandi, un solo accento caldo per pagina (le ricompense) per non affaticare.

---

## 10. Tono dei testi (UI copy)

⚠️ **Copy del prodotto in INGLESE** (vedi CLAUDE.md §Lingua). Tono: caldo, semplice, mai medico-allarmista.

- Reminder = invito ("Your fish are waiting. Time to clear the water?").
- Completato = gratificazione + beneficio ("Done! More energy for the next hours.").
- Skip = neutro, gentile ("No worries — see you in a bit.").
- Sblocco = festa breve ("New friend unlocked! Give your fish a name.").

---

## 11. Accessibilità

- Contrasto testo ≥ 4.5:1 sul dark (i token `text-high`/`text-mid` rispettano).
- Stati non comunicati col solo colore (anche icona/forma/testo).
- Animazioni rispettano `prefers-reduced-motion` (versione statica/ridotta).
- Aree cliccabili ≥ 44px. Focus visibile (`brand-bright`).

---

## 12. Asset da produrre

### Logo (DEFINITO)

- **Concetto:** una gamba stilizzata **in punta di piedi** (tallone alzato = il gesto del soleus
  push-up); il polpaccio teso sfocia in una **freccia verso l'alto** = "Up" + energia.
- **Colori:** corpo teal `#2DD4BF` con highlight `#5EEAD4` e ombra `#0D9488`; **glow caldo corallo
  `#FF8A5B`** sotto il tallone (segna il punto del movimento). Contorno scuro per stacco.
- **Due versioni (in `assets/logo/`):**
  - `soleup-icon-trasparent.png` — **PNG vero RGBA trasparente** (preferito: sito/header/ovunque).
    ⚠️ Nome scritto `trasparent` (senza la seconda "p"). Nei prototipi HTML è referenziato come
    `soleup-icon.png` → quando si costruisce, copiarlo/rinominarlo in `soleup-icon.png` per le viste web.
  - `soleup-icon-dark.png` — sfondo dark pieno `#0A1F2B`.
  - **Icone estensione:** ✅ **fatte** — PNG RGBA veri 16/32/48/128 in `extension/public/icons/icon-{16,32,48,128}.png`,
    generati dal trasparente con `sharp-cli` (`--fit contain --background "#00000000"`); colorType=6 verificato.
    Il logo è stato copiato in `web/public/soleup-icon.png` per le viste web (come da prototipi).
- **Formato:** 1:1, esportato a 1024×1024. Da qui ricavare 16/32/48/128px per l'estensione.
- **Da verificare:** leggibilità a 16px (il dettaglio interno del polpaccio potrebbe impastarsi →
  eventuale variante semplificata per le mini-dimensioni); ricalco in **SVG** per scalabilità.
- **Logo orizzontale (da fare):** icona + scritta "SoleUp" (font Sora 700, `text-high`), per header
  web. NON mettere il nome dentro l'icona quadrata.

### Altri asset

- ✅ Set illustrato acquario: vetro/fondale, **24 abitanti** (SVG in `Fish.tsx`), scatola cibo (mode `feed`), bolle, raggi luce — fatto.
- ✅ Icona estensione 16/32/48/128px — fatta; badge progresso reso a runtime dal service worker (`chrome.action.setBadgeText`).
- 🔜 Open Graph / social preview immagine dedicata per le pagine pubbliche (oggi OG usa metadati testuali + favicon).
- 🔜 Logo orizzontale per header web (oggi: icona + scritta "SoleUp" composte in `PublicNav`/`AppSidebar`).

---

## 13. Mappatura design → codice (dove vive ogni cosa)

| Design                                                        | File reale                                                                                                                                    |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Token colore/raggi/font                                       | `shared/src/design/tokens.ts` + `shared/src/design/theme.css` (custom property CSS)                                                           |
| Acquario (acqua, pulizia top→down, raggi, bolle, alghe, feed) | `shared/src/worlds/aquarium/{AquariumView.tsx,aquarium.css}`                                                                                  |
| Pesci illustrati (24, per tier/species)                       | `shared/src/worlds/aquarium/{Fish.tsx,roster.ts}`                                                                                             |
| Timer 0-click (countdown→active→done)                         | `shared/src/useExerciseTimer.ts`                                                                                                              |
| Popup extension (§8)                                          | `extension/src/popup/{Popup.tsx,popup.css}`                                                                                                   |
| Badge progresso + notifica silenziosa                         | `extension/src/background/index.ts`                                                                                                           |
| Landing (§9 pubbliche)                                        | `web/src/app/(public)/page.tsx` + `components/{PublicNav,PublicFooter,HeelRaiseIllustration}.tsx`                                             |
| Dashboard/World/Stats/Settings (§9 private)                   | `web/src/app/(app)/{dashboard,world,stats,settings}/page.tsx` + `components/{AppSidebar,AppTopbar,StatsView,SettingsForm,AquariumWidget}.tsx` |
| Bottoni/card/eyebrow/stat-number (§5)                         | `web/src/components/ui.tsx`                                                                                                                   |
| Animazioni landing (heel-raise, glow, fadeUp)                 | `web/src/app/globals.css` (`@keyframes su-*`)                                                                                                 |

⚠️ Le tabelle colore di §2 e la scala di §3/§4 sono **rispecchiate** nel codice; in caso di divergenza **vince il codice** (`tokens.ts`/`theme.css`).
