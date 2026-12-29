const { Pool } = require('pg');
const path = require('path');
// Load the root .env no matter which folder the script is started from
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error('DATABASE_URL is not set. Add it to .env (local) or the Vercel environment variables.');
}

const pool = new Pool({
    connectionString: connectionString,
    ssl: { rejectUnauthorized: false },
    max: 4,
    connectionTimeoutMillis: 10000
});
// 쉬고 있던 연결이 끊겨도 서버가 죽지 않게 한다. 다음 요청은 새 연결을 쓴다
pool.on('error', err => console.error('DB connection lost:', err.message));

const db = {
    // Wrapper for db.all (SELECT multiple)
    all: (sql, params, callback) => {
        // Convert SQLite ? placeholders to Postgres $1, $2...
        let paramIndex = 1;
        const pgSql = sql.replace(/\?/g, () => `$${paramIndex++}`);

        pool.query(pgSql, params, (err, res) => {
            if (err) {
                if (callback) callback(err, null);
            } else {
                if (callback) callback(null, res.rows);
            }
        });
    },

    // Wrapper for db.get (SELECT single)
    get: (sql, params, callback) => {
        let paramIndex = 1;
        const pgSql = sql.replace(/\?/g, () => `$${paramIndex++}`);

        pool.query(pgSql, params, (err, res) => {
            if (err) {
                if (callback) callback(err, null);
            } else {
                if (callback) callback(null, res.rows[0]);
            }
        });
    },

    // Wrapper for db.run (INSERT/UPDATE/DELETE)
    run: function (sql, params, callback) {
        let paramIndex = 1;
        const pgSql = sql.replace(/\?/g, () => `$${paramIndex++}`);

        pool.query(pgSql, params, (err, res) => {
            if (callback) {
                // Mimic SQLite 'this' context for lastID and changes
                // Postgres logic returns rowCount. lastID is trickier without RETURNING.
                // For this app, checking 'changes' (rowCount) is most important.
                const context = {
                    changes: res ? res.rowCount : 0,
                    lastID: 0 // Placeholder, if needed modify SQL to RETURNING id
                };
                callback.call(context, err);
            }
        });
    },

    // Helper to close pool
    close: () => {
        pool.end();
    }
};

module.exports = db;
