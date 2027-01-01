# dk.prompts.html

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

En letvægts, afhængighedsfri statisk HTML/CSS/JS-webapplikation med strukturerede, parametriserede danske prompt-skabeloner til AI-assistenter som Gemini, ChatGPT og Grok.

**Live demo:** [https://shgpost.github.io/dk.prompts.html/](https://shgpost.github.io/dk.prompts.html/)

## Sider

- **Analyse** ([index.html](index.html) / [live](https://shgpost.github.io/dk.prompts.html/)) – 9 strukturerede analyse- og læringsprompts med fælles kildefelt.
- **Bedste pris** ([bedste-pris.html](bedste-pris.html) / [live](https://shgpost.github.io/dk.prompts.html/bedste-pris.html)) – Mobilvenlig side til prisjagt (fly, transport, hoteller og Airbnb). Nye prompts tilføjes som ren tekst med `## Titel`, hvor `#Feltnavn` bliver til et tekstfelt, `#Feltnavn:valg1|valg2` og `#Feltnavn:valg1+valg2` bliver til klikbare chips (enkelt-/flervalg), og `#date`/`#Feltnavn:date` bliver til en datovælger med valgfri varighed.

## Funktioner

- **Ingen afhængigheder eller build-trin** – Ren statisk HTML, CSS (`style.css`) og JavaScript (`app.js`), der kører direkte i browseren.
- **Dynamiske parametre med live-opdatering** – Dropdowns og tekst-/talfelter (`data-var`) opdaterer promptteksten øjeblikkeligt (`data-bind`).
- **Fælles kildefelt** – Indsæt tekst eller et link i feltet **Kilde** øverst på siden, så bliver det automatisk vedhæftet, når du kopierer en prompt.
- **Et-kliks kopiering** – Klik på kopier-knappen eller direkte på selve promptfeltet for at kopiere til udklipsholderen (med fallback til `document.execCommand`, hvis Clipboard API ikke er tilgængeligt).
- **Direkte genveje** – Hvert promptkort har hurtiglinks til Gemini, ChatGPT og Grok.
- **Responsivt layout** – Tilpasser sig automatisk skærmstørrelsen med CSS Grid og indlejrede SVG-illustrationer.

## Inkluderede prompts

| # | Prompt | Parametre |
|---|--------|-----------|
| 1 | **Uddrag beslutningsgrundlag** | `Fagrolle`, `Antal` |
| 2 | **Handlingsplan** | `Maks. antal trin` |
| 3 | **Skjulte antagelser** | `Fokusområde` |
| 4 | **Sammenlign perspektiver** | `Perspektiv A`, `Perspektiv B` |
| 5 | **Vurder ud fra en rolle** | `Målgruppe / Rolle`, `Vurderingskriterier` |
| 6 | **Kortlæg procesmodel** | `Format for model` |
| 7 | **Modargumenter & nuancer** | `Antal` |
| 8 | **80/20-prioritering** | `Antal` |
| 9 | **Feynman-teknikken – lær et emne** | `Emne` |

## Kom i gang

Klon repository'et:

```bash
git clone https://github.com/shgpost/dk.prompts.html.git
cd dk.prompts.html
```

### Åbn direkte i browseren

Dobbeltklik på `index.html`, eller åbn den direkte fra din browser.

### Kør med en lokal server (valgfrit)

Hvis du vil teste i et miljø, der matcher en webserver (fx for fuld understøttelse af Clipboard API via `localhost`):

```bash
# Med Python
python -m http.server 8000

# Eller med Node.js
npx serve .
```

Åbn derefter `http://localhost:8000` (eller den adresse, som `serve` angiver) i din browser.

### Hosting med GitHub Pages

Da projektet består af én statisk HTML-fil uden build-trin, kan det hostes direkte via **GitHub Pages** ved at vælge branchen `main` og rodmappen (`/`).

## Teknisk opbygning

Siderne deler fælles styling og logik uden eksterne afhængigheder:

- **[style.css](style.css):** Fælles design-variabler (`:root`), navigation, kortlayout, responsivt CSS Grid og mobiltilpasning.
- **[app.js](app.js):** Fælles JavaScript, som:
  - indsætter SVG-gradienten til Gemini-ikonerne og udfylder `.action-bar` på alle kort med kopier-knap, statusbesked og links til Gemini, ChatGPT og Grok,
  - binder `[data-var]`-felter live til `<span data-bind="...">`,
  - parser ren tekst (`## Titel`, `#Feltnavn`, `#Feltnavn:valg1|valg2`, `#Feltnavn:valg1+valg2` og `#date`/`#Feltnavn:date`) fra `<script type="text/plain" id="prompts">` på sider som `bedste-pris.html`,
  - håndterer kopiering til udklipsholderen (og vedhæfter `#source-input`, hvis siden har et kildefelt).
- **[index.html](index.html):** 9 analyse- og læringsprompts som `<article class="card">`-elementer med et fælles kildefelt (`#source-input`).
- **[bedste-pris.html](bedste-pris.html):** Enkel skabelon til ren-tekst prompts, hvor `## Titel` starter et nyt kort, `#Feltnavn` bliver til et tekstfelt, `#Feltnavn:valg1|valg2` bliver til enkeltvalg-chips, `#Feltnavn:valg1+valg2` bliver til flervalg-chips, og `#date`/`#Feltnavn:date` bliver til en datovælger med valgfri varighed.

## Bidrag

Bidrag er meget velkomne – uanset om det er nye prompt-skabeloner, forbedringer til eksisterende tekster, fejlrettelser eller UX-forbedringer. Læs [CONTRIBUTING.md](CONTRIBUTING.md) for retningslinjer og arbejdsgang.

## Licens

Dette projekt er udgivet under **MIT-licensen**. Se [LICENSE](LICENSE) for den fulde licenstekst.
