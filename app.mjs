import { check, money, sample } from './model.mjs';

const by = id => document.getElementById(id);
const inputs = ['quote', 'costs', 'deposit'].map(by);
const hints = inputs.map(input => by(`${input.id}-hint`));
const help = hints.map(hint => hint.textContent);
let draft = '';

function update() {
  const r = check(inputs.map(input => input.value));
  const invalid = r.fieldErrors.some(Boolean);
  inputs.forEach((input, i) => {
    input.setAttribute('aria-invalid', Boolean(r.fieldErrors[i]));
    hints[i].textContent = r.fieldErrors[i] || help[i];
    hints[i].classList.toggle('error', Boolean(r.fieldErrors[i]));
  });
  by('invalid').hidden = !invalid;
  by('valid').hidden = invalid;
  draft = invalid ? '' : r.msg;
  by('message').hidden = !draft;
  by('copy-status').textContent = '';
  if (invalid) return;
  by('hero').classList.toggle('short', Boolean(r.gap));
  by('status').textContent = r.loss ? 'Quote does not cover upfront costs' : 'Cash you’d put in';
  by('amount').textContent = money(r.loss || r.gap);
  by('explain').textContent = r.loss ? 'Your quote is this far below your upfront costs. Raise the quote or lower your costs before asking for a deposit.' :
    r.gap ? 'This is what you’d have to cover yourself at the proposed deposit.' : r.surplus ?
      `${money(r.surplus)} of the deposit is left after your upfront costs.` : 'The proposed deposit covers your upfront costs exactly.';
  by('fill').style.width = `${r.costs === 0 ? 100 : Math.min(100, r.deposit / r.costs * 100)}%`;
  by('coverage').textContent = `${money(r.deposit)} proposed · ${money(r.costs)} in upfront costs`;
  by('minimum').textContent = money(r.costs);
  by('balance-row').hidden = Boolean(r.loss);
  by('balance').textContent = r.loss ? '' : money(r.quote - r.costs);
  by('draft').textContent = draft;
}
inputs.forEach(input => input.addEventListener('input', update));
by('reset').addEventListener('click', () => {
  inputs.forEach((input, i) => { input.value = sample[i]; });
  update();
});
by('copy').addEventListener('click', async () => {
  if (!draft) return;
  try {
    await navigator.clipboard.writeText(draft);
    by('copy-status').textContent = 'Copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(by('draft'));
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    by('copy-status').textContent = 'Copy the selected text.';
  }
});
update();
