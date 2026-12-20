const fs = require('fs');
const html = fs.readFileSync('e:/china russia/git/WWSUTRUTheWebOfLiesRevealed/survey-platform/emotional-map.html', 'utf8');

// Extract script
const scriptContent = html.substring(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));

// Mock minimal DOM
global.document = {
  getElementById: (id) => ({
    id,
    value: 50,
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => null,
    style: {},
    setAttribute: () => {},
    insertBefore: () => {},
    appendChild: () => {}
  }),
  createElement: () => ({
    setAttribute: () => {},
    appendChild: () => {},
    addEventListener: () => {},
    style: {}
  }),
  createElementNS: () => ({
    setAttribute: () => {},
    appendChild: () => {},
    addEventListener: () => {},
    style: {}
  })
};
global.window = global;

const modified = scriptContent.replace('function evaluateAtPathT(', 'global.evaluateAtPathT = function evaluateAtPathT(');
eval(modified);

function testVec(label, v0, psi0, v1, psi1, t) {
  const r = evaluateAtPathT(v0, psi0, v1, psi1, t);
  console.log(`\n=== ${label} ===`);
  console.log(`Path: (${v0}, ${psi0}) -> (${v1}, ${psi1}) at t=${t} [Pos: (${r.vt.toFixed(2)}, ${r.psit.toFixed(2)})]`);
  console.log('Top 3 emotions:');
  r.scored.slice(0, 3).forEach((s, i) => console.log(` ${i + 1}. ${s.emotion.name} (${s.score.toFixed(2)})`));
  if (r.bestGoalToward) console.log(' Goal Toward:', r.bestGoalToward.point.label, `(+${r.bestGoalToward.localPull.toFixed(2)})`);
  if (r.bestAntiToward) console.log(' Anti Toward:', r.bestAntiToward.point.label, `(+${r.bestAntiToward.localPull.toFixed(2)})`);
  if (r.bestAntiAway)   console.log(' Anti Away:  ', r.bestAntiAway.point.label,   `(${r.bestAntiAway.localPull.toFixed(2)})`);
}

testVec('User Plunge into Lesser Hard Anti-Goal', -0.06, -0.03, -1.22, 1.16, 1.0);
testVec('Escaping Lesser Evil toward Greater Good', -1.0, 1.0, 1.0, 1.0, 0.8);
testVec('Escaping Greater Evil toward Origin/Safety', -1.2, -1.2, 0.0, 0.0, 0.8);
testVec('Plunging into Greater Hard Anti-Goal', 0.0, 0.0, -1.8, -1.8, 1.0);
testVec('Reaching Greater Hard Goal', 0.0, 0.0, 1.8, 1.8, 1.0);
testVec('Reaching Lesser Hard Goal', 0.0, 0.0, 1.8, -1.8, 1.0);
