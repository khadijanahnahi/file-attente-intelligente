-- Données de DÉMONSTRATION (développement uniquement). Mot de passe des 3 comptes : Demo1234!
INSERT INTO agent (nom, login, mot_de_passe, role) VALUES ('Administrateur', 'admin', '$2a$10$15U5Mtb4jULqtuNe3dBJ3.C/mdkfnWjkzeL/HEsxnnoj3Dfcdq7aO', 'ADMIN');
INSERT INTO agent (nom, login, mot_de_passe, role) VALUES ('Responsable', 'responsable', '$2a$10$15U5Mtb4jULqtuNe3dBJ3.C/mdkfnWjkzeL/HEsxnnoj3Dfcdq7aO', 'RESPONSABLE');
INSERT INTO agent (nom, login, mot_de_passe, role) VALUES ('Agent Guichet', 'guichet1', '$2a$10$15U5Mtb4jULqtuNe3dBJ3.C/mdkfnWjkzeL/HEsxnnoj3Dfcdq7aO', 'GUICHET');
INSERT INTO service (nom, prefixe) VALUES ('Acte de naissance', 'N');
INSERT INTO file_attente (service_id, politique) SELECT id, 'PRIORITE' FROM service WHERE prefixe = 'N';
INSERT INTO service (nom, prefixe) VALUES ('Légalisation de signature', 'L');
INSERT INTO file_attente (service_id, politique) SELECT id, 'PRIORITE' FROM service WHERE prefixe = 'L';
INSERT INTO service (nom, prefixe) VALUES ('Certificat de résidence', 'R');
INSERT INTO file_attente (service_id, politique) SELECT id, 'PRIORITE' FROM service WHERE prefixe = 'R';
INSERT INTO guichet (numero, service_id, agent_id)
  SELECT 1, s.id, a.id FROM service s, agent a WHERE s.prefixe = 'N' AND a.login = 'guichet1';
COMMIT;
