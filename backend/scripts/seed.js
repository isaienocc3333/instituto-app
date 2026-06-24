const fs = require('fs');
const path = require('path');
const pool = require('../db/pool');

async function seed() {
    try {
        const sql = fs.readFileSync(
            path.join(__dirname, '../db/seeds/data.sql'),
            'utf8'
        );
        
        // Dividir el SQL en statements individuales
        const statements = sql.split(';').filter(stmt => stmt.trim());
        
        for (const statement of statements) {
            await pool.query(statement);
        }
        
        console.log('✅ Datos insertados exitosamente');
        
        // Verificar
        const result = await pool.query('SELECT COUNT(*) FROM estudiantes');
        console.log(`📊 Total de estudiantes: ${result.rows[0].count}`);
        
        const sections = await pool.query('SELECT COUNT(*) FROM secciones');
        console.log(`📊 Total de secciones: ${sections.rows[0].count}`);
    } catch (error) {
        console.error('❌ Error en seed:', error.message);
    } finally {
        await pool.end();
    }
}

seed();