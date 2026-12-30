-- À exécuter UNE fois avec SYSTEM, connecté à la PDB (FREEPDB1 ou XEPDB1).
-- Remplacez le mot de passe avant d'exécuter.
CREATE USER files_attente IDENTIFIED BY "Oracle2026"
  DEFAULT TABLESPACE users QUOTA UNLIMITED ON users;
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE TO files_attente;
