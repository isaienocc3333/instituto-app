const fs = require('fs');
const path = require('path');
const pool = require('../db/pool');

async function migrate() {
    try {
        const sql = fs.readFileSync(
            path.join(__dirname, '../db/migrations/001_init.sql'),
            'utf8'
        );
        
        await pool.query(sql);
        console.log('✅ Migración completada exitosamente');
    } catch (error) {
        console.error('❌ Error en migración:', error.message);
    } finally {
        await pool.end();
    }
}

migrate();