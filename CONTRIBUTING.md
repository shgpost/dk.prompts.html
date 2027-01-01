# Bidrag til dk.prompts.html

Tak for din interesse i at bidrage til `dk.prompts.html`! Alle former for bidrag er velkomne, herunder:

- Nye prompt-skabeloner på dansk
- Forbedringer og præciseringer af eksisterende prompts
- Fejlrettelser (f.eks. kopiering, bindinger eller layout)
- Forbedringer af brugeroplevelse, responsivitet og tilgængelighed
- Forbedringer til dokumentationen

## Sådan bidrager du (arbejdsgang)

1. **Fork repository'et** på GitHub til din egen konto.
2. **Klon din fork** lokalt:
   ```bash
   git clone https://github.com/<dit-brugernavn>/dk.prompts.html.git
   cd dk.prompts.html
   ```
3. **Opret en ny branch** til din ændring:
   ```bash
   git checkout -b tilfoej/ny-prompt
   ```
4. **Foretag dine ændringer** og test den ændrede side (`index.html` og/eller `bedste-pris.html`) lokalt i en browser.
5. **Commit dine ændringer** med en klar og beskrivende besked:
   ```bash
   git add bedste-pris.html   # eller index.html
   git commit -m "Tilføj prompt for <kort beskrivelse>"
   ```
6. **Push til din fork** og åbn en **Pull Request** mod `main`-branchen i dette repository.

Beskriv gerne kort i din Pull Request, hvad du har ændret, og hvordan det er testet.

## Sådan tilføjer du en ny prompt

### På `bedste-pris.html` (spar penge – ren tekst)

Siden **Bedste pris** ([bedste-pris.html](bedste-pris.html)) samler prompts til at spare penge – fx på flybilletter, hoteller, Airbnb, abonnementer, forsikringer og forhandling. Her behøver du hverken at skrive HTML eller JavaScript.

Åbn [bedste-pris.html](bedste-pris.html), og tilføj blot en ny blok inde i `<script type="text/plain" id="prompts">`:

```text
## Find billigste hotel
Sammenlign #Type:hotel|Airbnb i #By for #AntalPersoner | Dato: #date.
Prioriteter: #Prioriteter:beliggenhed+familievenligt+gratis_afbestilling.
Vis forskellen mellem direkte booking og bookingportaler inkl. gebyrer.
```

- `## Titel` opretter automatisk et nyt promptkort.
- `#Feltnavn` bliver til et tekstfelt, mens de øvrige syntakser styrer felttypen:

| Syntaks | Bliver automatisk til | Betydning |
|---|---|---|
| `#Feltnavn` | Tekstfelt (`<input>`) | Frit svar (fx `#By`, `#AntalPersoner`) |
| `#Feltnavn:valg1\|valg2` | Klikbare chips (single-select) | Vælg **én** (`\|` = eller) |
| `#Feltnavn:valg1+valg2+valg3` | Klikbare chips (multi-select) | Vælg **flere** (`+` = og) |
| `#date` eller `#Feltnavn:date` | Datovælger + valgfri varighed | Vælg dato og evt. antal dage |

- Brug `_` i chip-valg for mellemrum (fx `gratis_afbestilling` vises som **Gratis afbestilling** og indsættes som `gratis afbestilling`).
- Valgte multi-select chips indsættes kommasepareret i prompten; hvis ingen er valgt, indsættes `ingen særlige`.
- CamelCase og underscores i feltnavne bliver automatisk formateret til læsbare etiketter (fx `#AntalPersoner` → **Antal personer**, `#date` → **Dato**).

### På `index.html` (HTML-kort)

Alle promptkort ligger som `<article class="card">`-elementer inde i `<main class="grid">` i [index.html](index.html).

Brug følgende skabelon som udgangspunkt:

```html
<!-- ==================== PROMPT 10 ==================== -->
<article class="card">
  <div class="card-header">
    <span class="badge">10</span>
    <h2>Titel på prompt</h2>
  </div>

  <!-- Valgfri SVG-illustration -->
  <div class="visual">
    <svg viewBox="0 0 260 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Enkel SVG-grafik -->
    </svg>
  </div>

  <div class="controls">
    <div class="control-group">
      <label for="prompt-10-eksempel">Parameter</label>
      <input id="prompt-10-eksempel" type="text" data-var="eksempel" value="standardværdi">
    </div>
  </div>

  <div class="prompt-output" title="Klik for at kopiere">Skriv din prompt her med <span data-bind="eksempel">standardværdi</span>.</div>

  <div class="action-bar"></div>
</article>
```

**Vigtigt:**
- Lad `<div class="action-bar"></div>` være tom – den fælles [app.js](app.js) indsætter automatisk kopier-knap, statusbesked og links til Gemini, ChatGPT og Grok.
- Sørg for, at `data-var="..."` på kontrolfeltet matcher `data-bind="..."` på det tilhørende `<span>` i `.prompt-output`.

## Retningslinjer for kvalitet og kode

- **Hold projektet afhængighedsfrit:** Brug kun statisk HTML, den fælles `style.css` og `app.js` uden eksterne CDN-scripts, frameworks eller build-trin.
- **Skriv klart dansk:** Både brugerflade og prompts bør være skrevet på letlæseligt og præcist dansk.
- **Gør prompts konkrete og kildeforankrede:** Undgå vage instruktioner. Angiv tydeligt ønsket format, begrænsninger og hvordan manglende data skal håndteres.
- **Test før PR:** Verificér i en browser, at:
  - På `bedste-pris.html`: `#Feltnavn`, `#Feltnavn:valg1|valg2` (enkeltvalg-chips), `#Feltnavn:valg1+valg2` (flervalg-chips) og `#date`/`#Feltnavn:date` (datovælger + valgfri varighed) bliver til de rigtige felter og opdaterer prompten live.
  - På `index.html`: alle `data-var`-felter opdaterer promptteksten korrekt, og kopiering virker både med og uden indhold i feltet **Kilde**.
  - Kortet ser pænt ud og er nemt at bruge på både desktop og smalle skærme (mobilbredde).

## Fejlrapporter og forslag (Issues)

Opret gerne et Issue på GitHub, hvis du finder en fejl eller har en idé til en ny funktion eller prompt. Inkludér så vidt muligt:

- En kort beskrivelse af problemet eller forslaget
- Trin til at genskabe fejlen
- Hvilken browser og hvilket styresystem du bruger
- Forventet vs. faktisk opførsel

## God tone

Vi ønsker et åbent, respektfuldt og konstruktivt fællesskab. Hold diskussioner saglige, vær hjælpsom i reviews, og antag gode intentioner.

## Licens

Ved at indsende bidrag til dette repository accepterer du, at dine bidrag stilles til rådighed under projektets [MIT-licens](LICENSE).
