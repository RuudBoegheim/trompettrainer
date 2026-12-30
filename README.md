# TrompetTrainer – Meespeelapp

Een kleine, statische webapp (geen installatie, geen server nodig) met twee pagina's:

| Bestand | Wat |
|---|---|
| `index.html` | **Meespelen**: kies snel een nummer (1–99 of de extra stukken), kies een bron en pas het tempo aan. |
| `musescore.html` | **MuseScore**: aparte pagina met alle gevonden partituren, filters, zoekfunctie en kopieerknoppen. |
| `data.js` | Alle nummers, bronnen, video-id's en MuseScore-links (automatisch gegenereerd). |
| `style.css` | Gedeelde vormgeving voor beide pagina's. |
| `grepen.html` | Kopie van je bestaande grepentrainer, zodat de map `meespeelapp` zelfstandig op een website kan staan. |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Zorgt dat de app op je telefoon als app-icoon op het startscherm kan worden gezet. |
| `app-common.js` | Deel-knop, toastmeldingen en registratie van de service worker. |
| `sw.js` | Service worker: altijd de nieuwste versie ophalen (network-first) en offline-terugval. |
| `Start Meespeelapp.bat` | Start de app lokaal op je pc via een mini-server (nodig voor YouTube in de app). |

## Starten

**Aanbevolen: dubbelklik op `Start Meespeelapp.bat`.**
Deze start een klein lokaal servertje (op `http://127.0.0.1:8765`) en opent de app in je browser. Er verschijnt een geminimaliseerd venster "TrompetTrainer server"; laat dat openstaan zolang je de app gebruikt en sluit het om de server te stoppen. De app werkt daarna gewoon zonder internet, behalve de YouTube-video's.

**Waarom niet gewoon `index.html` dubbelklikken?**
Dat kan wel, maar dan blokkeert YouTube ingesloten video's met **fout 153** (YouTube accepteert geen embed vanaf een `file://`-adres). De app vangt dat netjes op: je ziet dan een melding met een knop *Open op YouTube* in plaats van de videospeler. De MuseScore-pagina en lokaal audiobestand werken via `file://` gewoon wel. Wil je de video's écht in de app afspelen (met tempo-regeling), gebruik dan de `.bat`-startknop of open de app via een eigen lokale webserver.

## Op je telefoon zetten en delen

De app is een statische website. Je hebt geen server of database nodig: zet de hele map `meespeelapp` op een gratis statische host en deel de link.

### Snelste route: Netlify Drop (gratis, HTTPS)

1. Ga op je pc naar <https://app.netlify.com/drop> (log in met je e-mail of GitHub als daarom wordt gevraagd).
2. **Sleep de hele map `meespeelapp`** in het uploadvak. Netlify maakt daar direct een site van en geeft een link zoals `https://iets-langs.netlify.app`.
3. Optioneel: maak de link mooier via *Site configuration → Change site name* (bijv. `trompettrainer-jouwnaam`).
4. Deel die link met je medestudenten (WhatsApp, e-mail, QR-code). Zij hoeven niets te installeren.
5. Later iets aangepast? Sleep de map opnieuw naar Netlify of gebruik *Deploys → Drag and drop*.

Alternatieven: GitHub Pages, Cloudflare Pages of Vercel (ook gratis statische hosting).

### GitHub Pages (met je GitHub-account)

Werkt hetzelfde en is gratis; je krijgt een link als `https://<gebruikersnaam>.github.io/<repo>/`.

1. Maak op GitHub een nieuw **public** repository aan (bijv. `trompettrainer`).
2. Klik in het lege repo op **uploading an existing file** en sleep de **inhoud** van de map `meespeelapp` erin (dus `index.html`, `musescore.html`, `grepen.html`, `style.css`, `data.js`, `app-common.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`; `README.md` en `Start Meespeelapp.bat` mogen mee maar zijn niet nodig). Zorg dat `index.html` in de **hoofdmap** van het repo staat, niet in een submap.
3. Klik op **Commit changes**.
4. Ga naar **Settings → Pages** → bij *Build and deployment*: **Source: Deploy from a branch** → **Branch: main** en **/ (root)** → **Save**.
5. Wacht 1–2 minuten; bovenaan Settings → Pages verschijnt de link. Open die op je telefoon en gebruik *Toevoegen aan startscherm / Zet op beginscherm*.

Let op: een GitHub Pages-site is in de praktijk **openbaar** (ook bij een private repo, tenzij je een Enterprise-oplossing gebruikt). Zet er dus **geen** MP3-bestanden of andere auteursrechtelijk beschermde audio in; alleen de app-bestanden hierboven.

### Eigen domein: boegheim.com

Voor later (nu niet actief): het gewenste `CNAME`-bestand staat als voorbeeld in `cname-boegheim.com.txt` (met `boegheim.com` erin). Hernoem het naar `CNAME` (zonder extensie) en zet het in de hoofdmap van het repo als je gaat verhuizen. Laat het zolang je `ruudboegheim.github.io/trompettrainer/` gebruikt **niet** mee-uploaden, anders verwijst GitHub Pages meteen naar `boegheim.com`.

1. **GitHub:** repo → *Settings → Pages → Custom domain* → `boegheim.com` → *Save*. GitHub maakt dan een `CNAME`-bestand aan. De app is daarna bereikbaar op `https://boegheim.com/`; de oude link `https://ruudboegheim.github.io/trompettrainer/` verwijst automatisch door.
2. **DNS (bij je DNS-provider, nu ns1.your-server.de / Hetzner):**
   - Verwijder de bestaande `A`- en `AAAA`-records voor `@` (`boegheim.com`) die naar `88.198.219.246` en `2a01:4f8:d0a:27bd::2` wijzen (dat is de huidige Hetzner-server; daar staat nu een 404).
   - Voeg voor `@` vier **A**-records toe: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Voeg voor `@` vier **AAAA**-records toe: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - Vervang voor `www` de A/AAAA-records door één **CNAME**-record: `www` → `ruudboegheim.github.io` (zonder `/trompettrainer`).
   - Laat MX/TXT-records (e-mail e.d.) ongemoeid.
3. Wacht tot de DNS is doorgevoerd (minuten tot maximaal 24 uur). Zet daarna in *Settings → Pages* **Enforce HTTPS** aan zodra dat mogelijk is.
4. Controleren op de pc: `Resolve-DnsName boegheim.com -Type A` moet de vier GitHub-IP's geven en `Resolve-DnsName www.boegheim.com` moet naar `ruudboegheim.github.io` wijzen.

De app zelf heeft geen aanpassing nodig: alle paden zijn relatief en de **Deel app**-knop deelt automatisch `https://boegheim.com/`. Let op: localStorage (onthouden nummer/tempo/MyLibrary-code) is per domein, dus na de verhuizing staan die instellingen op het nieuwe domein eenmalig weer op de beginwaarden.

### Op je telefoon als app-icoon

- **iPhone (Safari):** open de link → Deel-knop → **Zet op beginscherm**.
- **Android (Chrome):** open de link → menu (⋮) → **Toevoegen aan startscherm** / **Installeren**.

De app gebruikt dan het trompet-icoon en opent zonder adresbalk. YouTube-video's hebben internet nodig; de MuseScore-pagina werkt altijd. De knop **Grepen trainer** werkt ook online, omdat `grepen.html` in dezelfde map zit (die pagina gebruikt wel eigen scripts van internet). Bovenaan de grepentrainer staat een knop **← Terug naar Meespelen** om direct terug te gaan naar de app.

De grepentrainer (`grepen.html`) bestaat alleen nog uit de **Lichtkrant**: oefenbereik, vensterinstellingen, toetsen voor de ventielen en het spel zelf staan op één scherm (past binnen één pagina, ook tijdens het spelen). De vroegere modi **Oefen** en **Sprint** zijn verwijderd. Bij **Toetsen voor ventielen** kun je het wijzigen van een toets annuleren met de knop **Annuleren**, door hetzelfde ventiel nogmaals aan te klikken of met **Esc**; daarna blijft de oude toets staan. Na een fout of gemiste noot stopt het spel; zodra je de juiste ventielcombinatie indrukt (of bij een rust/geen ventielen op Spatie drukt), telt een aftelling van **3 seconden** af voordat de noten weer gaan lopen. De aftelling (en de pauze-/foutmelding zonder fout) staat **onder de notenbalk**, op de plek van de ventielen, zodat de notenbalk en de volgende noot volledig zichtbaar blijven. De ruimte van de ventielen blijft daarbij gereserveerd, zodat de notenbalk tijdens en na de aftelling **op exact dezelfde plek** blijft staan en niet verspringt. Zo kun je de volgende noot rustig lezen.

### Delen-knop en automatische updates

- **Deel app:** rechtsboven in de navigatie staat **📤 Deel app**. Op een telefoon (HTTPS) opent de gewone deel-sheet van Android/iOS; op desktop wordt de link gekopieerd (of verschijnt een kopieervenster als het klembord niet beschikbaar is). Op de lokale versie (`127.0.0.1` of `file://`) meldt de knop dat je eerst moet hosten, omdat een lokale link niet bij anderen werkt.
- **Automatische updates:** de app gebruikt een service worker (`sw.js`) die alle bestanden van de app **network-first** ophaalt (`cache: 'no-store'`). Daardoor krijgen bezoekers bij het openen of verversen automatisch de nieuwste versie die op GitHub Pages/Netlify staat, zonder handmatig cache te legen. Offline valt de app terug op de laatst opgeslagen versie.
  - Op **GitHub Pages** wordt elke commit naar de gekozen branch automatisch gepubliceerd (duurt meestal ± 1 minuut).
  - Bij een eerste bezoek aan de nieuwe versie kan één keer een harde verversing nodig zijn om de service worker te installeren; daarna gaat het vanzelf.
  - Je hoeft dus geen versienummers in `data.js` of de HTML aan te passen. Alleen als je `sw.js` zelf wijzigt, is het verstandig de cachenaam (`trompettrainer-...`) te verhogen; de app herlaadt dan automatisch één keer.

### Delen met medestudenten

- Deel gewoon de link via de **📤 Deel app**-knop of de https-link. Iedereen kan op telefoon of pc dezelfde nummers en bronnen gebruiken.
- Keuzes en tempo worden per apparaat onthouden (localStorage); er is geen account en er worden geen gegevens verzameld.
- Liever niet openbaar? Deel de link alleen in je klasgroep of zet er een wachtwoord voor (bijv. via je eigen hosting/intranet).

## Originele MP3-bestanden delen

De officiële MyLibrary-tracks van het boek zijn auteursrechtelijk beschermd en gelicenseerd voor gebruik bij jouw boek. Zet ze daarom **niet openbaar** op een Netlify/GitHub-pagina. Twee praktische routes:

### A. Privé cloudmap + "Lokaal bestand" in de app (aanbevolen)

1. Zet de MP3's in een map in **OneDrive, Google Drive of Dropbox** en deel die map alleen met je medestudenten (specifieke personen, niet "iedereen met de link").
2. Zij openen de link op hun telefoon en downloaden het bestand naar hun toestel (iPhone: *Bestanden*-app, Android: *Downloads*).
3. In de app: kies het nummer → bron **Lokaal bestand** → kies of sleep het MP3-bestand. De app speelt het lokaal af (tempo 0,50–1,50×, toonhoogte blijft gelijk); het bestand wordt niet geüpload.

Alternatief voor kleine groepen: AirDrop (iPhone), Quick Share (Android), of een USB-kabel. Iedere student heeft natuurlijk ook zelf toegang tot de officiële audio via de MyLibrary-code in het boek.

### B. Eigen afgeschermde website met audiomap (alleen met toestemming/rechten)

Heb je toestemming om de opnamen te delen (bijv. eigen opnamen of materiaal van je docent), dan kun je ze in een submap `audio/` op je eigen webserver zetten en die map afschermen. De huidige app gebruikt voor audiobestanden bewust de knop **Lokaal bestand** (bestand op het toestel); rechtstreeks streamen vanaf de site zou nog een kleine uitbreiding van de app vragen.

## Meespelen (`index.html`)

- **Boek kiezen:** bovenin kies je het boek/de methode: **Horen, lezen & spelen 1**, **Horen, lezen & spelen 2**, **Horen, lezen & spelen 3**, **HLS 1 · De Bekende Liedjes**, **Leren spelen op je trompet · Nij Talint** of **Extra stukken** (Pirates of the Caribbean, Waltz No. 2). Nieuwe boeken komen hier automatisch bij zodra ze in `data.js` staan (zie hieronder); de kleurenlegenda onder het boekkeuzemenu vult zich ook automatisch.
- **Snel kiezen:** typ een nummer of titel in het zoekveld (sneltoets `/`), of filter binnen het boek op les (deel 1 en Nij Talint). De lijst toont de tracks per les (deel 1 en Nij Talint) of op tracknummer in boekvolgorde (deel 2, deel 3 en Bekende Liedjes).
- **Bronnen:** per nummer zie je welke video's er zijn: VanLent Music (NL), Gerard Viet (NL), Alex Ricart (ES), Donna Trumpet (FR), **Arno Roesems (altsaxofoon, bonus — geen trompet)**, **YouTube (bekende liedjes)** en **Nij Talint Orkest**. Een nummer kan meerdere video's binnen dezelfde bron hebben (bijv. instructievideo + meespeeltrack trompet + meespeeltrack allen); die verschijnen als aparte tabbladen. Voor de extra stukken staan de video's gegroepeerd (Pirates of the Caribbean, Waltz No. 2).
- **Deel 2 (71 tracks) en deel 3 (97 tracks):**
  - **Deel 2:** Gerard Viet (NL, 50 tracks), Alex Ricart (ES, 68 tracks) en Donna Trumpet (FR, 51 tracks). Alleen de tracks 39–41 (*Raad de maat*) hebben geen video (alleen lokaal audiobestand).
  - **Deel 3:** Alex Ricart (ES, 81 tracks) en Donna Trumpet (FR, 16 tracks). Geen video voor de tracks 13–15 (*Majeur of mineur*), 84 (*Sailor's Dance*) en 86–97 (schrijf-/intervaloefeningen); die hebben wel de officiële tracktitel en werken met een lokaal audiobestand.
  - De officiële **tracktitels** van deel 2 en 3 komen van de meespeel-CD-overzichten van Muziekcentrum Schimmel. De **lesindeling** van deel 2 en 3 (20 lessen per deel) is niet openbaar gevonden; daarom staan die delen als doorlopende tracklijst (1–71 en 1–97) in boekvolgorde. Heb je de inhoudsopgave met lesnummers, dan kunnen ze zo in `lessons[]` worden gezet.
  - Voor **MuseScore** zijn geen partituren gevonden die direct aan deel 2 of 3 gekoppeld zijn.
- **Arno Roesems (SAX):** zijn video's zijn voor **altsaxofoon** ingespeeld (Es-instrument). Ze zijn handig als melodie-/structuurvoorbeeld en voor de duetten en extra lesstukken, maar niet om zonder meer op trompet mee te spelen (andere klinkende toonhoogte).
  - Bij de nummers waarvan hij een video heeft staat hij als bronknop **Arno Roesems SAX**.
  - Zijn **29 extra lesvideo's** (duetten, klapduetten, echo- en paginavoorbeelden, extra stukken) zijn **geïntegreerd in de lessen waar ze bij horen**, in de volgorde van Arno's HLS1-playlist. Ze hebben een paars **♪**-nummer en een label als *Duet*, *Klapduet* of *Extra stuk*, en staan tussen de tracks in (bijv. Les 3: 17 → 18 → 19 → 20 → ♪ Klapduet → 21 → 22 → ♪ Samen en alleen).
- **HLS 1 · De Bekende Liedjes** (De Haske, Jaap Kastelein & Michiel Oldenkamp, DHP 0991608-401, vanaf les 2): meer dan zestig bekende melodieën in oplopende moeilijkheidsgraad. De volledige inhoudsopgave is online niet integraal beschikbaar; de app bevat de **13 bevestigde titels** uit de productpagina van Broekmans & Van Poppel (in boekvolgorde), met link naar dat boek. Waar mogelijk staan trompet-play-alongs (o.a. Koperblazen Nederland, Trumpet Covers, Trumpet Praise, The Brass Works Studio); bij *In de maneschijn*, *Roodkapje*, *De zilvervloot* en *Tiritomba* is de video een melodie-/koperreferentie (met label en uitleg), en bij *Wel Annemarieke* en *Zo gaat de molen* is tot nu toe geen video gevonden (alleen lokaal bestand / officiële audio). Deel je een foto van de volledige inhoudsopgave, dan kunnen de overige liedjes worden toegevoegd.
- **Leren spelen op je trompet · Nij Talint Orkest** (officiële site `nieuwtalentorkest.nl`, eerder `nijtalintorkest.nl`): alle **106 video's** van de trompetpagina en het instructievideo-overzicht, verdeeld over *Start · Uitlegvideo trompet* en de oefeningen **NT 1.1 t/m NT 6.4** (7 lessen, 32 items). Per oefening kies je de **Instructievideo**, de **Meespeeltrack trompet** en waar aanwezig ook de volledige/meerstemmige **meespeeltracks** (allen, stem 1–4, deel 1–3, enzovoort). De app host zelf geen video of audio; alles opent via YouTube of een lokaal bestand.
- **Tempo:** schuif van 0,50× tot 1,50× of kies een preset (0,5 · 0,75 · 1 · 1,25 · 1,5×).
  - Bij **YouTube** gebruikt de app de dichtstbijzijnde snelheid die YouTube aanbiedt (meestal 0,25-stappen); dat staat er dan bij.
  - Bij een **lokaal audiobestand** werkt elke 0,05-stap en blijft de toonhoogte behouden (pitch-correct).
- **Lokaal audiobestand (blijft bij de track staan):** kies of sleep een mp3/m4a/wav/ogg/flac. Het bestand wordt **lokaal op dit apparaat opgeslagen** (IndexedDB, niet geüpload) en aan die track gekoppeld. Kom je later terug bij hetzelfde nummer, dan staat het bestand er weer en speelt het direct af (ook na sluiten/heropenen van de browser). In de nummerlijst zie je bij zulke tracks een kleine **🎵 lokaal**-markering. Met **Wissen** verwijder je het opgeslagen bestand voor die track. Nummers zonder video gebruiken automatisch deze modus. De lege tracknummers zonder titel of video (10, 11, 15, 16, 43, 48, 49, 50) worden niet meer als lege regels getoond.
- **Meerdere bestanden of een map in één keer koppelen:** in het venster *Lokaal bestand* staan de knoppen **📂 Meerdere bestanden koppelen…** en **📁 Map koppelen…** (en je kunt meerdere bestanden op het dropvak slepen). De app herkent de bestanden op titel of op tracknummer (bijv. `01 - Open de Brug.mp3`, `Track 12.mp3`, `HLS1 05.mp3`) en koppelt ze automatisch aan de juiste tracks van het **geopende boek**. Niet-herkende bestanden worden met hun naam gemeld; die horen bijvoorbeeld bij een ander boek of hebben een afwijkende bestandsnaam.
- **MyLibrary-hulpknop (alleen bij HLS 1, 2 en 3):** in het venster *Lokaal bestand* staat bij de methodeboeken **Horen, lezen & spelen 1, 2 en 3** een blokje **Officiële audio via MyLibrary**. Daar kan iedere student zijn **eigen code uit het boek** invullen (wordt alleen lokaal in de browser bewaard). De knop opent de officiële site van Hal Leonard en kopieert de code, zodat je die daar alleen nog hoeft te plakken. **Let op:** de code intoetsen laat de app géén tracks automatisch ophalen of downloaden — Hal Leonard biedt daarvoor geen open koppeling en de audio is gelicenseerd per boek/gebruiker. De app host of download zelf geen audio en omzeilt niets. Kies of download je track daar (voor eigen gebruik) of gebruik een eigen opname, en koppel het bestand daarna hierboven (los, of in één keer alle bestanden/de map). Vanaf dat moment staan ze lokaal bij de juiste tracks.
  - **Niet van toepassing op *De Bekende Liedjes* en *Nij Talint*.** *De Bekende Liedjes* is een los speelboek zonder officiële online audio/meespeel-cd; *Leren spelen op je trompet* (Nij Talint Orkest) heeft al zijn uitlegvideo's en meespeeltracks gratis op de officiële site en op YouTube staan. Bij die boeken (en bij *Extra stukken*, dat uit aparte uitgaven komt) is het MyLibrary-blok verborgen en staat er een korte uitleg met de juiste verwijzing in plaats van de code-invoer. Dit wordt per boek geregeld met `mylibrary: true/false` en een optionele `localNote` in `data.js` (zie hieronder).
  - Zet je eigen MyLibrary-code **niet** in de README of op de publieke site; iedere student vult zijn eigen code uit het boek in.
- **Herhalen:** zet een stuk in loop (vooral handig bij een lokaal bestand of bij YouTube).
- **Onthouden:** laatst gekozen nummer, bron per nummer, tempo en herhaalstand worden lokaal opgeslagen (localStorage). Gekoppelde audiobestanden worden per track lokaal bewaard in IndexedDB (`trompetTrainerAudio`); ze verlaten dit apparaat nooit.
- **Sneltoetsen:** `spatie` = play/pauze · `←` `→` = vorig/volgend nummer · `-` `+` = tempo · `/` = zoeken.

## MuseScore (`musescore.html`)

- 22 partituren in drie categorieën: **Horen, lezen & spelen 1** (6), **Pirates of the Caribbean** (12) en **Waltz No. 2** (4). Voor **Horen, lezen & spelen 2 en 3** zijn geen direct aan de methode gekoppelde MuseScore-partituren gevonden.
- Filter met de knoppen, zoek op titel/auteur/instrument en klik op **Open op MuseScore** of **Kopieer link**.
- **Waarom geen ingebouwde bladmuziek?** De partituren zijn auteursrechtelijk beschermd of gelicenseerd (Hal Leonard / MuseScore). De officiële scores kun je op MuseScore.com bekijken/downloaden als je account dat toestaat; daarna open je het gedownloade bestand (MSCZ/MusicXML/PDF) in de MuseScore-app. Een link rechtstreeks in de app "uploaden" kan niet; een aparte linkpagina is daarom de makkelijkste en veiligste route. Zelf een score nabouwen in MuseScore kan natuurlijk altijd, maar dat is handwerk en niet nodig voor de stukken die al online staan.

## Gegevens aanpassen

`data.js` is gegenereerd uit `../horen-lezen-spelen-1-trompet-data.json` (het machine-leesbare overzicht in de bovenliggende map), aangevuld met de video's en playlistvolgorde van Arno Roesems (altsaxofoon). Wil je iets toevoegen of wijzigen? Pas `data.js` aan (het is gewone JavaScript: `window.TRUMPET_DATA = { ... };`).

### Structuur van `data.js` (geschikt voor meerdere lesboeken)

```
window.TRUMPET_DATA = {
  sources: { vanlent: {...}, viet: {...}, alex: {...}, donna: {...}, arno: {...},
             bekende: {...}, nto: {...} },
  books: [
    {
      id: "hls1", kind: "lessons",
      title: "Horen, lezen & spelen 1", subtitle: "...",
      lessons: [
        { id: "hls1-les-1", number: 1, title: "Les 1", items: [ ... ] },
        ...
      ]
    },
    {
      id: "extra", kind: "collection",
      title: "Extra stukken", subtitle: "Hal Leonard & overig",
      items: [ ... ]
    }
  ],
  musescore: { categories: [...], searchLinks: [...] }
}
```

- **Deel 2 en 3** staan als `kind: "collection"` met `items[]` (trackitems met keys `hls2-t1`…`hls2-t71` en `hls3-t1`…`hls3-t97`). Wil je ze later in lessen onderbrengen, zet ze dan om naar `kind: "lessons"` met `lessons: [{ number, title, items: [...] }, ...]`; de app schakelt dan automatisch de lesfilter in.
- **Extra stukken** (`extra`, `kind: "collection"`) bevat de `type: "multi"`-items Pirates en Waltz.
- **`books[]`**: elk boek heeft een unieke `id`, een `title`, een `subtitle` en `kind`:
  - `"lessons"`: een methode met `lessons[]` (elk met `number`, `title`, `items[]`). De lesvolgorde en de volgorde binnen een les is precies de volgorde in de arrays. De lesfilter in de app vult zich automatisch met de lessen van het gekozen boek.
  - `"collection"`: een verzameling losse stukken met `items[]` (zoals nu *Extra stukken*).
- **Twee soorten items:**
  - `type: "track"` – één stuk met bronnen per kanaal, bijv.:
    ```js
    { key: "hls1-t1", type: "track", number: 1, badge: "1", lesson: 1,
      title: "Open de Brug!", titleEn: "Raise the Bridge!",
      bonus: false, kindLabel: "",
      sources: { vanlent: { videoId, title, duration, url }, viet: null, alex: {...}, donna: {...}, arno: {...} } }
    ```
    Een bonusitem van Arno heeft `bonus: true`, `number: null`, `badge: "♪"`, `kindLabel: "Duet" | "Klapduet" | "Extra stuk"` en alleen `sources.arno`. De `key` moet uniek zijn (bijv. `"x-<youtube-id>"`).
  - `type: "multi"` – een extra stuk met meerdere video's in `groups[]` (zoals Pirates/Waltz): `{ key, type: "multi", badge: "★", kicker, title, subtitle, productUrl, linkLabel, groups: [{ title, items: [{ id, videoId, label, channel, dur, note }] }] }`.
- **`sources`**: gedeelde brondefinities met `label`, `lang`, `instrument`, `color`, `legend` (korte naam in de legenda) en `title` (tooltip). Een nieuw boek kan dezelfde bronnen gebruiken; een nieuwe bron voeg je toe en neem de key op in `SOURCE_ORDER` in `index.html`.
- **Meerdere video's bij één bron:** `sources.<key>` mag óf één video-object zijn óf een array van video-objecten met eigen `label`, `channel`, `title`, `duration` en optioneel `note`. De app maakt daar aparte bronknoppen van (bijv. *Instructievideo* en *Meespeeltrack trompet* bij Nij Talint). Boeken kunnen bovendien een `productUrl` en `linkLabel` hebben voor een link naar de officiële pagina in de speler.
- **MyLibrary per boek:** zet `mylibrary: true` alleen bij boeken met officiële online audio via Hal Leonard MyLibrary (nu HLS 1, 2 en 3). Bij alle andere boeken is het MyLibrary-blok verborgen; geef dan eventueel een `localNote` mee met een korte HTML-uitleg die in het *Lokaal bestand*-venster verschijnt (bijv. waar de officiële audio wel staat).

### Een nieuw lesboek toevoegen

1. Voeg een nieuw object toe aan `window.TRUMPET_DATA.books`, bijv.:
   ```js
   {
     id: "hls2", kind: "lessons",
     title: "Horen, lezen & spelen 2",
     subtitle: "Methode voor trompet · deel 2",
     lessons: [
       { id: "hls2-les-1", number: 1, title: "Les 1", items: [
         { key: "hls2-t1", type: "track", number: 1, badge: "1", lesson: 1,
           title: "Titel van het stuk", titleEn: "", bonus: false, kindLabel: "",
           sources: { vanlent: { videoId: "...", title: "...", duration: "1:02", url: "https://www.youtube.com/watch?v=..." },
                      viet: null, alex: null, donna: null, arno: null } },
         // ... volgende items in de gewenste volgorde
       ] },
       // ... volgende lessen
     ]
   }
   ```
2. Gebruik **unieke keys** per boek (bijv. `hls2-t1` in plaats van `t1`), zodat keuzes en bronvoorkeuren per boek/nummer onthouden blijven.
3. Klaar: het boek verschijnt automatisch in de boekkeuze; de lesfilter en de teller passen zich aan. Nummers zoeken werkt binnen het gekozen boek; de pijltjestoetsen lopen door de zichtbare lijst.

- `musescore.categories[]`: partituren per categorie; `musescore.searchLinks[]`: zoeklinks.

## Bestanden in de bovenliggende map

- `horen-lezen-spelen-1-trompet-overzicht.md` – het volledige bronoverzicht (documentatie).
- `horen-lezen-spelen-1-trompet-data.json` – dezelfde gegevens als JSON.
- `Trompet trainer V2.html` – je bestaande grepentrainer (origineel). De kopie in `meespeelapp/grepen.html` wordt gebruikt voor de online/gedeelde app.
