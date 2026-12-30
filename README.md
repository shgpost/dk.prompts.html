# dk.prompts.html

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

En letvægts, afhængighedsfri enkeltfils-webapplikation (`index.html`) med strukturerede, parametriserede danske prompt-skabeloner til AI-assistenter som Gemini, ChatGPT og Grok.

## Funktioner

- **Ingen afhængigheder eller build-trin** – Hele applikationen ligger i en enkelt `index.html` og kører direkte i browseren.
- **Dynamiske parametre med live-opdatering** – Dropdowns og tekst-/talfelter (`data-var`) opdaterer promptteksten øjeblikkeligt (`data-bind`).
- **Fælles kildefelt** – Indsæt tekst eller et link i feltet **Kilde** øverst på siden, så bliver det automatisk vedhæftet, når du kopierer en prompt.
- **Et-kliks kopiering** – Klik på kopier-knappen eller direkte på selve promptfeltet for at kopiere til udklipsholderen (med fallback til `document.execCommand`, hvis Clipboard API ikke er tilgængeligt).
- **Direkte genveje** – Hvert promptkort har hurtiglinks til Gemini, ChatGPT og Grok.
- **Responsivt layout** – Tilpasser sig automatisk skærmstørrelsen med CSS Grid og indlejrede SVG-illustrationer.

## Inkluderede prompts

| # | Prompt | Parametre |
|---|--------|-----------|
| 1 | **Udtræk beslutningsgrundlag** | `Fagrolle`, `Antal` |
| 2 | **Handlingsplan** | `Maks. antal trin` |
| 3 | **Skjulte antagelser** | `Fokusområde` |
| 4 | **Sammenlign perspektiver** | `Perspektiv A`, `Perspektiv B` |
| 5 | **Vurder gennem en rolle** | `Målgruppe / Rolle`, `Vurderingskriterier` |
| 6 | **Udtræk procesmodel** | `Format for model` |
| 7 | **Modargumenter & nuancer** | `Antal` |
| 8 | **80/20-prioritering** | `Antal` |
| 9 | **Feynman princippet – lær et emne** | `Emne` |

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

Alt ligger samlet i [index.html](index.html):

- **Styling:** Indlejret CSS med CSS-variabler (`:root`) og et responsivt CSS Grid (`.grid`).
- **Struktur:** Hvert promptkort er et `<article class="card">`-element inde i `<main class="grid">`.
- **Interaktivitet (inline JavaScript):**
  - Elementer med `data-var="<navn>"` binder deres værdi til alle `<span data-bind="<navn>">` inden for samme kort.
  - Handlingsbjælken (`.action-bar`) udfyldes automatisk via `ACTION_BAR_HTML` med kopier-knap, statusbesked og links til Gemini, ChatGPT og Grok.
  - Ved kopiering kombineres den aktuelle prompttekst med indholdet fra `#source-input`, hvis feltet ikke er tomt.

## Bidrag

Bidrag er meget velkomne – uanset om det er nye prompt-skabeloner, forbedringer til eksisterende tekster, fejlrettelser eller UX-forbedringer. Læs [CONTRIBUTING.md](CONTRIBUTING.md) for retningslinjer og arbejdsgang.

## Licens

Dette projekt er udgivet under **MIT-licensen**. Se [LICENSE](LICENSE) for den fulde licenstekst.
