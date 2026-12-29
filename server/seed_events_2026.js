// 2026년 일정을 DB에 넣는다. event_code가 같으면 새로 만들지 않고 내용만 맞춘다(여러 번 돌려도 된다).
//   node server/seed_events_2026.js          무엇이 바뀌는지만 본다
//   node server/seed_events_2026.js --apply  실제로 넣는다
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env'), quiet: true });
const { Client } = require('pg');
const events = require('./data/qwer_schedule_2026');

(async () => {
    const apply = process.argv.includes('--apply');
    const c = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
    await c.connect();
    try {
        await c.query('BEGIN');
        await c.query('ALTER TABLE events ADD COLUMN IF NOT EXISTS lat double precision, ADD COLUMN IF NOT EXISTS lng double precision');
        // 자동 번호가 기존 최대 번호보다 뒤처져 있으면 겹치므로 먼저 맞춘다
        await c.query("SELECT setval('events_id_seq', GREATEST((SELECT max(id) FROM events), (SELECT last_value FROM events_id_seq)))");
        let added = 0, changed = 0;
        for (const e of events) {
            const v = [e.date, e.title, e.type, e.location ?? null, JSON.stringify(e.tags || []), e.runtime, e.event_code, e.lat ?? null, e.lng ?? null];
            const up = await c.query(
                `UPDATE events SET date=$1, title=$2, type=$3, location=$4, tags=$5, runtime=$6, lat=$8, lng=$9 WHERE event_code=$7
                 AND (date, title, type, location, tags, runtime, lat, lng) IS DISTINCT FROM ($1,$2,$3,$4,$5,$6::int,$8::float8,$9::float8)`, v);
            changed += up.rowCount;
            const ins = await c.query(
                `INSERT INTO events (date, title, type, location, tags, runtime, event_code, lat, lng)
                 SELECT $1,$2,$3,$4,$5,$6,$7,$8,$9 WHERE NOT EXISTS (SELECT 1 FROM events WHERE event_code=$7)`, v);
            added += ins.rowCount;
        }
        const n = (await c.query("SELECT left(date,4) y, count(*)::int n FROM events GROUP BY 1 ORDER BY 1")).rows;
        const extra = (await c.query("SELECT event_code FROM events WHERE date LIKE '2026-%' AND NOT (event_code = ANY($1))", [events.map(e => e.event_code)])).rows;
        console.log({ added, changed, extra: extra.map(r => r.event_code), total: Object.fromEntries(n.map(r => [r.y, r.n])) });
        await c.query(apply ? 'COMMIT' : 'ROLLBACK');
        console.log(apply ? '넣었습니다' : '미리 보기만 했습니다. 넣으려면 --apply');
    } catch (err) {
        await c.query('ROLLBACK').catch(() => {});
        throw err;
    } finally {
        await c.end();
    }
})().catch(err => { console.error('실패:', err.message); process.exit(1); });
