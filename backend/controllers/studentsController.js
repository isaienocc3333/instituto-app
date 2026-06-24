const pool = require('../db/pool');

exports.getAll = async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM estudiantes ORDER BY nombre');
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM estudiantes WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.getBySection = async (req, res, next) => {
    try {
        const { sectionId } = req.params;
        const result = await pool.query(
            'SELECT * FROM estudiantes WHERE seccion_id = $1 ORDER BY nombre',
            [sectionId]
        );
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
    try {
        const { nie, nombre, estado, observacion, validada, seccion_id } = req.body;
        const result = await pool.query(
            `INSERT INTO estudiantes (nie, nombre, estado, observacion, validada, seccion_id) 
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [nie, nombre, estado || 'Matriculado', observacion, validada !== undefined ? validada : true, seccion_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nie, nombre, estado, observacion, validada, seccion_id } = req.body;
        const result = await pool.query(
            `UPDATE estudiantes SET 
                nie = $1, nombre = $2, estado = $3, observacion = $4, 
                validada = $5, seccion_id = $6, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $7 RETURNING *`,
            [nie, nombre, estado, observacion, validada, seccion_id, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.searchByNie = async (req, res, next) => {
    try {
        const { nie } = req.params;

        const result = await pool.query(`
            SELECT 
                e.*,
                s.nombre as seccion_nombre,
                s.grado,
                s.tipo,
                s.jornada
            FROM estudiantes e
            LEFT JOIN secciones s ON e.seccion_id = s.id
            WHERE e.nie = $1
        `, [nie]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Estudiante no encontrado',
                message: `No se encontró ningún estudiante con NIE: ${nie}`
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM estudiantes WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.json({ message: 'Estudiante eliminado correctamente' });
    } catch (error) {
        next(error);
    }
};

exports.updatePhoto = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { foto } = req.body; // foto es un string en base64

        if (!foto) {
            return res.status(400).json({ error: 'La foto es requerida' });
        }

        const result = await pool.query(
            'UPDATE estudiantes SET foto = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [foto, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }

        res.json({
            message: 'Foto actualizada correctamente',
            estudiante: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
};