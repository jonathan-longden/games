/* Every case must be finishable: ids resolve, the answers exist, pictures ship. */
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = ['cases.js', 'media.js', 'data2.js', 'case5.js', 'case6.js', 'case7.js', 'case8.js'].map(f => readFileSync(join(web, f), 'utf8')).join('\n');
const { CASES, PHOTOS, CLIPS } = vm.runInNewContext(src + '\n;({CASES,PHOTOS,CLIPS})', { window: {}, document: { addEventListener() {} }, console });

const img = n => assert.ok(existsSync(join(web, 'img', n + '.jpg')), `missing img/${n}.jpg`);
for (const p of PHOTOS) img(p);
for (const c of CASES) {
  const leads = new Set(c.leads.map(l => l.id)), sus = new Set(c.suspects.map(s => s.id));
  const pins = new Set(c.map.pins.map(p => p.id)), t = m => `${c.id}: ${m}`;
  assert.ok(sus.has(c.killer), t('killer is not a suspect'));
  assert.equal(leads.size, c.leads.length, t('duplicate lead id'));
  assert.equal(c.motives.filter(o => o.ok).length, 1, t('needs one right motive'));
  assert.equal(c.hows.filter(o => o.ok).length, 1, t('needs one right method'));
  for (const l of c.leads) if (l.requires) assert.ok(leads.has(l.requires), t(`${l.id} needs missing ${l.requires}`));
  // Sealed leads must all become reachable.
  const open = new Set(); let grew = true;
  while (grew) { grew = false; for (const l of c.leads) if (!open.has(l.id) && (!l.requires || open.has(l.requires))) { open.add(l.id); grew = true; } }
  assert.equal(open.size, leads.size, t('a sealed lead can never open'));
  for (const L of c.links) for (const id of [...L.a, ...L.b])
    assert.ok(leads.has(id) || sus.has(id.replace(/^s:/, '')), t(`link "${L.t}" points at missing ${id}`));
  for (const id of c.map.route.order) assert.ok(pins.has(id), t(`route uses missing pin ${id}`));
  assert.equal(c.map.route.notes.length, c.map.route.order.length, t('route notes'));
  img('cover_' + c.id); img('scene_' + c.id);
  console.log(`ok  ${c.title}: ${c.leads.length} leads, ${c.links.length} connections, ${c.map.route.order.length} stops`);
}
for (const [id, c] of Object.entries(CLIPS)) if (c.film) for (const ext of c.dur ? ['jpg', 'mp4'] : ['jpg'])
  assert.ok(existsSync(join(web, 'vid', c.film + '.' + ext)), `clip ${id} needs vid/${c.film}.${ext}`);
console.log('ok  footage files');
