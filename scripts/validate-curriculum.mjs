import { Chess } from 'chess.js';
import { courses } from '../src/lib/data/curriculum.js';
let bad=0, total=0;
for (const c of courses) {
  for (const l of c.lines) {
    total++;
    const ch = new Chess();
    try {
      for (const m of l.moves) ch.move(m);
    } catch(e) {
      bad++;
      console.log(`BAD ${c.slug} :: ${l.name} :: ${e.message}`);
      console.log('   moves:', l.moves.join(' '));
    }
  }
}
console.log({courses:courses.length,total,bad});
