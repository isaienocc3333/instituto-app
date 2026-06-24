const pool = require('../db/pool');

exports.getAll = async (req, res, next) => {
    try {
        const result = await pool.query(`
            SELECT 
                s.*,
                COUNT(e.id) as student_count,
                COALESCE(json_agg(e.*) FILTER (WHERE e.id IS NOT NULL), '[]') as estudiantes
            FROM secciones s
            LEFT JOIN estudiantes e ON s.id = e.seccion_id
            GROUP BY s.id
            ORDER BY s.id
        `);
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            SELECT 
                s.*,
                COALESCE(json_agg(e.*) FILTER (WHERE e.id IS NOT NULL), '[]') as estudiantes
            FROM secciones s
            LEFT JOIN estudiantes e ON s.id = e.seccion_id
            WHERE s.id = $1
            GROUP BY s.id
        `, [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Sección no encontrada' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.getStudents = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM estudiantes WHERE seccion_id = $1 ORDER BY nombre',
            [id]
        );
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
    try {
        const { id, nombre, grado, tipo, jornada } = req.body;
        const result = await pool.query(
            'INSERT INTO secciones (id, nombre, grado, tipo, jornada) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [id, nombre, grado, tipo, jornada]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nombre, grado, tipo, jornada } = req.body;
        const result = await pool.query(
            'UPDATE secciones SET nombre = $1, grado = $2, tipo = $3, jornada = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
            [nombre, grado, tipo, jornada, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Sección no encontrada' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM secciones WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Sección no encontrada' });
        }
        res.json({ message: 'Sección eliminada correctamente' });
    } catch (error) {
        next(error);
    }
};