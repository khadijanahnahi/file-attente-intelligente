-- À exécuter une fois sur une base existante, connecté comme files_attente.
ALTER TABLE ticket MODIFY (etat VARCHAR2(15 CHAR));

ALTER TABLE journal_commande MODIFY (
  etat_avant VARCHAR2(15 CHAR),
  etat_apres VARCHAR2(15 CHAR)
);
