const $ = id => document.getElementById(id);
const history = [];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Uniform random integer below n, without modulo bias.
function rand(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  let x;
  do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= limit);
  return x % n;
}
function options() {
  return [...new Set($('opts').value.split('\n').map(s => s.trim()).filter(Boolean))];
}
function drawHistory() {
  $('history').replaceChildren(...history.map(h => { const li = document.createElement('li'); li.textContent = h; return li; }));
}
$('pick').onclick = () => {
  const list = options();
  if (list.length < 2) { $('status').textContent = 'Add at least two different options.'; $('status').className = 'status bad'; return; }
  $('status').className = 'status';
  const winner = list[rand(list.length)];
  const finish = () => {
    $('result').textContent = winner;
    $('status').textContent = 'Picked from ' + list.length + ' options.';
    history.unshift(winner); history.length = Math.min(history.length, 10); drawHistory();
    if ($('remove').checked) $('opts').value = list.filter(o => o !== winner).join('\n');
    $('pick').disabled = false;
  };
  if (reduce) return finish();
  $('pick').disabled = true;
  let i = 0;
  const t = setInterval(() => {
    $('result').textContent = list[rand(list.length)];
    if (++i >= 12) { clearInterval(t); finish(); }
  }, 70);
};
$('clear').onclick = () => { history.length = 0; drawHistory(); $('result').innerHTML = '&nbsp;'; $('status').textContent = 'History cleared.'; };
