-- Tabla de secciones
CREATE TABLE IF NOT EXISTS secciones (
    id VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    grado VARCHAR(30) NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    jornada VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de estudiantes
CREATE TABLE IF NOT EXISTS estudiantes (
    id SERIAL PRIMARY KEY,
    nie VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    estado VARCHAR(20) DEFAULT 'Matriculado',
    observacion TEXT,
    validada BOOLEAN DEFAULT TRUE,
    seccion_id VARCHAR(10) REFERENCES secciones(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar performance
CREATE INDEX IF NOT EXISTS idx_estudiantes_seccion_id ON estudiantes(seccion_id);
CREATE INDEX IF NOT EXISTS idx_estudiantes_nie ON estudiantes(nie);

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers
DROP TRIGGER IF EXISTS update_secciones_updated_at ON secciones;
CREATE TRIGGER update_secciones_updated_at 
    BEFORE UPDATE ON secciones 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_estudiantes_updated_at ON estudiantes;
CREATE TRIGGER update_estudiantes_updated_at 
    BEFORE UPDATE ON estudiantes 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();