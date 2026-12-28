import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {emoji,pictureId,withPictures} from '../dist/pictures.js';
import {letters} from '../dist/post-lessons.js';

const sheet=readFileSync('dist/assets/hinh.svg','utf8');
test('mọi emoji trong mã trò chơi đều có hình của làng',()=>{
 let seen=0;
 for(const f of readdirSync('dist').filter(f=>f.endsWith('.js')&&!['offline.js','releases.js','pictures.js'].includes(f)))
  for(const e of readFileSync('dist/'+f,'utf8').match(emoji)||[]){seen++;assert.ok(sheet.includes(`<symbol id="${pictureId(e)}"`),f+' '+e);}
 assert.ok(seen>250);assert.match(sheet,/OpenMoji.*CC BY-SA/);assert.ok(!/<script|href=|url\(/.test(sheet));
});
test('chỉ đổi chữ giữa các thẻ, giữ thuộc tính và chữ trong tranh',()=>{
 assert.equal(withPictures('<b aria-label="🐟">x</b>'),'<b aria-label="🐟">x</b>');
 assert.equal(withPictures('<svg><text x="1">🐟</text></svg>'),'<svg><text x="1">🐟</text></svg>');
 assert.match(withPictures('<b>👩‍🚀 bay</b>'),/^<b><svg class="hinh".*#h1f469-200d-1f680"\/><\/svg> bay<\/b>$/);
 assert.equal(withPictures('★ ✓ 3 × 4 → 12'),'★ ✓ 3 × 4 → 12');
});
test('Én đưa thư đủ tranh, nhà ngói và nhà lá đúng tên',()=>{
 for(const s of letters.stops)for(const n of [s.sky,...s.art])assert.ok(readFileSync('dist/assets/en/'+n+'.webp').length>1000);
 assert.deepEqual(letters.homes,['nhà ngói','nhà lá']);
 assert.match(readFileSync('dist/post-art.js','utf8'),/id%2\?'wood-house':'library'/);
 const art=readFileSync('tools/scene-art.mjs','utf8');
 assert.match(art,/ library:square\(`[^`]*roofed\(\)/);
});
