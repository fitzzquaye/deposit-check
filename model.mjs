export const sample = ['400', '180', '100'];
export const money = cents => 'GH₵' + new Intl.NumberFormat('en-GH', {
  minimumFractionDigits: cents % 100 ? 2 : 0,
  maximumFractionDigits: 2,
}).format(cents / 100);

// Integer pesewas keep subtraction exact. Accept a one- or two-digit decimal part.
export function readAmount(raw) {
  const s = raw.trim();
  if (!/^(?:\d{1,8})(?:[.,]\d{0,2})?$/.test(s)) return null;
  const [units, fraction = ''] = s.split(/[.,]/);
  return Number(units) * 100 + Number(fraction.padEnd(2, '0'));
}

export function check(vals) {
  const n = vals.map(readAmount);
  const [quote, costs, deposit] = n;
  const fieldErrors = n.map((num, i) => num === null ?
    (vals[i].trim() ? 'Use a valid amount with up to 2 decimal places.' : 'Enter an amount.') : '');
  if (quote === 0) fieldErrors[0] = 'Enter a quote greater than zero.';
  if (quote !== null && deposit !== null && quote > 0 && deposit > quote) {
    fieldErrors[2] = 'Deposit cannot be more than the job quote.';
  }
  if (fieldErrors.some(Boolean)) return { fieldErrors };
  const gap = Math.max(0, costs - deposit);
  const surplus = Math.max(0, deposit - costs);
  const loss = Math.max(0, costs - quote);
  const msg = loss || !gap ? '' :
    `To cover the upfront costs, I’ll need a deposit of ${money(costs)} before I start. That leaves ${money(quote - costs)} to pay later.`;
  return { fieldErrors, quote, costs, deposit, gap, surplus, loss, msg };
}
