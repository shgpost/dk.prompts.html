const GEMINI_GRADIENT_SVG = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="gem-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#4285F4"/>
        <stop offset="50%" stop-color="#9B72CB"/>
        <stop offset="100%" stop-color="#D96570"/>
      </linearGradient>
    </defs>
  </svg>
`;

const ACTION_BAR_HTML = `
  <span class="status-msg">Kopieret ✓</span>
  <button type="button" class="icon-btn copy-btn" title="Kopier prompt til udklipsholder" aria-label="Kopier">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  </button>
  <a class="icon-btn" href="https://gemini.google.com/app" target="_blank" rel="noopener" title="Åbn Gemini" aria-label="Gemini">
    <svg viewBox="0 0 24 24" fill="none">
      <path fill="url(#gem-grad)" d="M12 2C12.4 7.5 16.5 11.6 22 12C16.5 12.4 12.4 16.5 12 22C11.6 16.5 7.5 12.4 2 12C7.5 11.6 11.6 7.5 12 2Z"/>
    </svg>
  </a>
  <a class="icon-btn" href="https://chatgpt.com/" target="_blank" rel="noopener" title="Åbn ChatGPT" aria-label="ChatGPT">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.75a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L3.99 14a4.5 4.5 0 0 1-1.65-6.1zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z"/>
    </svg>
  </a>
  <a class="icon-btn" href="https://grok.com/" target="_blank" rel="noopener" title="Åbn Grok" aria-label="Grok">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 2.5C7.98 2.5 3.5 6.98 3.5 12.5c0 2.13.67 4.1 1.81 5.72L3.5 21.5l3.56-1.58A9.94 9.94 0 0 0 13.5 22.5c5.52 0 10-4.48 10-10 0-1.78-.47-3.45-1.29-4.9l-2.1 2.1c.25.88.39 1.82.39 2.8 0 3.87-3.13 7-7 7-1.63 0-3.13-.56-4.32-1.5L21.5 5.68 19.82 4 7.5 16.32A6.96 6.96 0 0 1 6.5 12.5c0-3.87 3.13-7 7-7 1.15 0 2.23.28 3.19.77l2.12-2.12A9.93 9.93 0 0 0 13.5 2.5z"/>
    </svg>
  </a>
`;

const TAG_REGEX = /(^|[\s([{"'„])#([A-Za-zÆØÅæøå][A-Za-zÆØÅæøå0-9_-]*)(?::(date(?=$|[\s)\].,;!?])|[^\s)\].,;!?|]+(?:\|[^\s)\].,;!?|]+)+|[^\s)\].,;!?|+]+(?:\+[^\s)\].,;!?|+]+)+))?/g;

const DANISH_MONTHS = [
  'januar', 'februar', 'marts', 'april', 'maj', 'juni',
  'juli', 'august', 'september', 'oktober', 'november', 'december'
];

function parseISODate(iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function formatDanishDate(d) {
  return `${d.getDate()}. ${DANISH_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function formatDateRange(isoDate, durationRaw) {
  const start = parseISODate(isoDate);
  const days = parseInt(durationRaw, 10);
  const hasDays = Number.isInteger(days) && days > 0;
  const daysLabel = hasDays ? `${days} ${days === 1 ? 'dag' : 'dage'}` : '';

  if (start && hasDays) {
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + days);
    return `${formatDanishDate(start)} – ${formatDanishDate(end)} (${daysLabel})`;
  }
  if (start) return formatDanishDate(start);
  if (hasDays) return daysLabel;
  return null;
}

function formatLabel(tag) {
  if (tag.toLowerCase() === 'date') return 'Dato';
  const spaced = tag
    .replace(/[_-]+/g, ' ')
    .replace(/([a-zæøå0-9])([A-ZÆØÅ])/g, '$1 $2')
    .trim();
  const words = spaced.split(/\s+/).map((w, i) => {
    const isAcronym = w.length > 1 && w === w.toUpperCase() && /[A-ZÆØÅ]/.test(w);
    const formatted = isAcronym ? w : w.toLowerCase();
    return i === 0 ? formatted.charAt(0).toUpperCase() + formatted.slice(1) : formatted;
  });
  return words.join(' ');
}

function formatOptionValue(opt) {
  return opt.replace(/_/g, ' ');
}

function formatOptionLabel(opt) {
  const val = formatOptionValue(opt);
  return val.charAt(0).toUpperCase() + val.slice(1);
}

function extractTags(text) {
  const tags = [];
  const byName = new Map();
  TAG_REGEX.lastIndex = 0;
  let match;
  while ((match = TAG_REGEX.exec(text)) !== null) {
    const name = match[2];
    const rawOpts = match[3];
    let type = 'text';
    let options = null;
    if (rawOpts === 'date' || (!rawOpts && (name.toLowerCase() === 'date' || name.toLowerCase() === 'dato'))) {
      type = 'date';
    } else if (rawOpts) {
      if (rawOpts.includes('|')) {
        type = 'single';
        options = rawOpts.split('|');
      } else if (rawOpts.includes('+')) {
        type = 'multi';
        options = rawOpts.split('+');
      }
    }
    if (!byName.has(name)) {
      const entry = { name, type, options };
      byName.set(name, entry);
      tags.push(entry);
    } else if (type !== 'text' && byName.get(name).type === 'text') {
      byName.get(name).type = type;
      byName.get(name).options = options;
    }
  }
  return tags;
}

function buildPromptOutput(container, text, tagMap) {
  TAG_REGEX.lastIndex = 0;
  let lastIndex = 0;
  let match;
  while ((match = TAG_REGEX.exec(text)) !== null) {
    const prefix = match[1];
    const tag = match[2];
    const entry = tagMap ? tagMap.get(tag) : null;
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    if (prefix) {
      container.appendChild(document.createTextNode(prefix));
    }
    const span = document.createElement('span');
    span.dataset.bind = tag;
    if (entry && entry.type === 'single') {
      span.textContent = formatOptionValue(entry.options[0]);
    } else if (entry && entry.type === 'multi') {
      span.textContent = 'ingen særlige';
    } else if (entry && entry.type === 'date') {
      span.textContent = `[${formatLabel(tag).toLowerCase()}]`;
    } else {
      span.textContent = `[${tag}]`;
    }
    container.appendChild(span);
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function parsePlainTextPrompts(raw) {
  const prompts = [];
  const lines = raw.split(/\r?\n/);
  let current = null;

  lines.forEach(line => {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      if (current) {
        const tekst = current.lines.join('\n').trim();
        if (tekst) prompts.push({ titel: current.titel, tekst });
      }
      current = { titel: heading[1], lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  });

  if (current) {
    const tekst = current.lines.join('\n').trim();
    if (tekst) prompts.push({ titel: current.titel, tekst });
  }

  return prompts;
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  return Promise.resolve();
}

// Indsæt fælles SVG-gradient til Gemini-ikonerne
if (!document.getElementById('gem-grad')) {
  document.body.insertAdjacentHTML('afterbegin', GEMINI_GRADIENT_SVG);
}

// Render eventuelle ren-tekst prompts (<script type="text/plain" id="prompts">)
const promptsEl = document.getElementById('prompts');
const promptsGrid = document.getElementById('prompts-grid');

if (promptsEl && promptsGrid) {
  const promptSuffix = (promptsEl.dataset.suffix || '').trim();
  const prompts = parsePlainTextPrompts(promptsEl.textContent);

  prompts.forEach((prompt, index) => {
    const cardNumber = index + 1;
    const promptTekst = promptSuffix && !prompt.tekst.includes(promptSuffix)
      ? `${prompt.tekst}\n${promptSuffix}`
      : prompt.tekst;
    const tags = extractTags(promptTekst);
    const tagMap = new Map(tags.map(t => [t.name, t]));

    const card = document.createElement('article');
    card.className = 'card';

    const header = document.createElement('div');
    header.className = 'card-header';
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = String(cardNumber);
    const title = document.createElement('h2');
    title.textContent = prompt.titel;
    header.appendChild(badge);
    header.appendChild(title);
    card.appendChild(header);

    if (tags.length > 0) {
      const controls = document.createElement('div');
      controls.className = 'controls';

      tags.forEach(({ name, type, options }) => {
        const labelText = formatLabel(name);
        const inputId = `prompt-${cardNumber}-${name}`;

        const group = document.createElement('div');
        if (type === 'multi' || (type === 'single' && options.length > 3)) {
          group.className = 'control-group control-group-full';
        } else if (type === 'date') {
          group.className = 'control-group control-group-date';
        } else {
          group.className = 'control-group';
        }

        if (type === 'single' || type === 'multi') {
          const label = document.createElement('span');
          label.className = 'control-label';
          label.id = `${inputId}-label`;
          label.textContent = labelText;

          const chipGroup = document.createElement('div');
          chipGroup.className = 'chip-group';
          chipGroup.setAttribute('role', type === 'single' ? 'radiogroup' : 'group');
          chipGroup.setAttribute('aria-labelledby', `${inputId}-label`);
          if (type === 'single') {
            chipGroup.dataset.single = name;
          } else {
            chipGroup.dataset.multi = name;
          }

          options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            const isActive = type === 'single' && i === 0;
            btn.className = isActive ? 'chip active' : 'chip';
            btn.setAttribute('aria-pressed', String(isActive));
            btn.dataset.value = formatOptionValue(opt);
            btn.textContent = formatOptionLabel(opt);
            chipGroup.appendChild(btn);
          });

          group.appendChild(label);
          group.appendChild(chipGroup);
        } else if (type === 'date') {
          const label = document.createElement('label');
          label.setAttribute('for', inputId);
          label.textContent = labelText;

          const dateWrap = document.createElement('div');
          dateWrap.className = 'date-inputs';
          dateWrap.dataset.dateGroup = name;

          const dateInput = document.createElement('input');
          dateInput.type = 'date';
          dateInput.id = inputId;
          dateInput.className = 'date-picker';
          dateInput.setAttribute('aria-label', labelText);

          const durationInput = document.createElement('input');
          durationInput.type = 'number';
          durationInput.className = 'date-duration';
          durationInput.min = '1';
          durationInput.max = '365';
          durationInput.inputMode = 'numeric';
          durationInput.placeholder = 'Dage (valgfri)';
          durationInput.setAttribute('aria-label', 'Varighed i dage (valgfri)');

          dateWrap.appendChild(dateInput);
          dateWrap.appendChild(durationInput);
          group.appendChild(label);
          group.appendChild(dateWrap);
        } else {
          const label = document.createElement('label');
          label.setAttribute('for', inputId);
          label.textContent = labelText;

          const control = document.createElement('input');
          control.type = 'text';
          control.id = inputId;
          control.dataset.var = name;
          control.placeholder = `Indtast ${labelText.toLowerCase()}...`;
          control.autocomplete = 'off';

          group.appendChild(label);
          group.appendChild(control);
        }

        controls.appendChild(group);
      });

      card.appendChild(controls);
    }

    const output = document.createElement('div');
    output.className = 'prompt-output';
    output.title = 'Klik for at kopiere';
    buildPromptOutput(output, promptTekst, tagMap);
    card.appendChild(output);

    const actionBar = document.createElement('div');
    actionBar.className = 'action-bar';
    card.appendChild(actionBar);

    promptsGrid.appendChild(card);
  });
}

// Valgfrit kildefelt (bruges kun på sider, der har #source-input)
const sourceInput = document.getElementById('source-input');
const clearSourceBtn = document.getElementById('clear-source');
if (sourceInput && clearSourceBtn) {
  clearSourceBtn.addEventListener('click', () => {
    sourceInput.value = '';
    sourceInput.focus();
  });
}

// Tilslut action bar, live-opdatering og kopiering på alle promptkort
document.querySelectorAll('.card').forEach(card => {
  const output = card.querySelector('.prompt-output');
  const actionBar = card.querySelector('.action-bar');
  actionBar.innerHTML = ACTION_BAR_HTML;

  const copyBtn = actionBar.querySelector('.copy-btn');
  const statusMsg = actionBar.querySelector('.status-msg');

  card.querySelectorAll('[data-var]').forEach(control => {
    const update = () => {
      const name = control.dataset.var;
      const val = control.value.trim() || `[${name}]`;
      card.querySelectorAll(`[data-bind="${name}"]`).forEach(span => {
        span.textContent = val;
      });
    };
    control.addEventListener('input', update);
    control.addEventListener('change', update);
  });

  card.querySelectorAll('[data-single]').forEach(chipGroup => {
    const name = chipGroup.dataset.single;
    chipGroup.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        chipGroup.querySelectorAll('.chip').forEach(other => {
          other.classList.remove('active');
          other.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        const val = btn.dataset.value;
        card.querySelectorAll(`[data-bind="${name}"]`).forEach(span => {
          span.textContent = val;
        });
      });
    });
  });

  card.querySelectorAll('[data-multi]').forEach(chipGroup => {
    const name = chipGroup.dataset.multi;
    chipGroup.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const isActive = btn.classList.toggle('active');
        btn.setAttribute('aria-pressed', String(isActive));
        const selected = Array.from(chipGroup.querySelectorAll('.chip.active'))
          .map(el => el.dataset.value);
        const val = selected.length > 0 ? selected.join(', ') : 'ingen særlige';
        card.querySelectorAll(`[data-bind="${name}"]`).forEach(span => {
          span.textContent = val;
        });
      });
    });
  });

  card.querySelectorAll('[data-date-group]').forEach(dateWrap => {
    const name = dateWrap.dataset.dateGroup;
    const dateInput = dateWrap.querySelector('.date-picker');
    const durationInput = dateWrap.querySelector('.date-duration');
    const fallback = `[${formatLabel(name).toLowerCase()}]`;
    const update = () => {
      const val = formatDateRange(dateInput.value, durationInput.value) || fallback;
      card.querySelectorAll(`[data-bind="${name}"]`).forEach(span => {
        span.textContent = val;
      });
    };
    dateInput.addEventListener('input', update);
    dateInput.addEventListener('change', update);
    durationInput.addEventListener('input', update);
    durationInput.addEventListener('change', update);
  });

  const handleCopy = () => {
    const promptText = output.innerText.trim();
    const sourceText = sourceInput ? sourceInput.value.trim() : '';
    const finalPayload = sourceText
      ? `${promptText}\n\nKilde:\n${sourceText}`
      : promptText;

    copyText(finalPayload).then(() => {
      statusMsg.textContent = sourceText ? 'Kopieret inkl. kilde ✓' : 'Kopieret ✓';
      statusMsg.classList.add('visible');
      setTimeout(() => statusMsg.classList.remove('visible'), 1800);
    });
  };

  copyBtn.addEventListener('click', handleCopy);
  output.addEventListener('click', handleCopy);
});
