DROP TABLE IF EXISTS login_log, assignment, project, users, rol, usuarios CASCADE;

CREATE TABLE rol (
  id_rol SERIAL PRIMARY KEY,
  name_rol VARCHAR(50) NOT NULL UNIQUE,
  description_rol VARCHAR(200) NOT NULL
);

CREATE TABLE users (
  id_user SERIAL PRIMARY KEY,
  name_user VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  id_rol INT NOT NULL REFERENCES rol (id_rol),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE project (
  id_project VARCHAR(20) PRIMARY KEY,
  name_project VARCHAR(100) NOT NULL,
  description_project VARCHAR(300),
  status_project VARCHAR(20) NOT NULL DEFAULT 'activo'
    CHECK (status_project IN ('activo', 'en pausa', 'finalizado')),
  start_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE assignment (
  id_user INT NOT NULL REFERENCES users (id_user) ON DELETE CASCADE,
  id_project VARCHAR(20) NOT NULL REFERENCES project (id_project) ON DELETE CASCADE,
  id_rol INT NOT NULL REFERENCES rol (id_rol),
  assigned_hours INT NOT NULL CHECK (assigned_hours >= 0),
  assigned_at TIMESTAMP NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id_user, id_project)
);

CREATE TABLE login_log (
  id_log SERIAL PRIMARY KEY,
  id_user INT REFERENCES users (id_user) ON DELETE SET NULL,
  name_attempt VARCHAR(100) NOT NULL,
  success BOOLEAN NOT NULL,
  attempted_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_rol ON users (id_rol);
CREATE INDEX idx_assignment_project ON assignment (id_project);
CREATE INDEX idx_assignment_rol ON assignment (id_rol);
CREATE INDEX idx_login_log_user ON login_log (id_user);

INSERT INTO rol (name_rol, description_rol) VALUES
  ('admin', 'Administrador: gestiona usuarios, proyectos y asignaciones'),
  ('usuario', 'Usuario: participa en los proyectos que le asignan');

INSERT INTO project (id_project, name_project, description_project, status_project) VALUES
  ('PRJ-001', 'Landing de Brawlhalla', 'Pagina principal con imagenes, leyendas y botones de acceso', 'finalizado'),
  ('PRJ-002', 'Panel de administracion', 'Panel del admin con tarjetas de resumen y tabla de usuarios', 'activo'),
  ('PRJ-003', 'Backend con Neon', 'API en Node.js y Express conectada a PostgreSQL en Neon', 'activo');
