BEGIN;

DO $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM pg_attribute
        WHERE attrelid = 'ticket'::regclass
          AND attname = 'etat'
          AND NOT attisdropped
          AND format_type(atttypid, atttypmod) NOT LIKE 'character varying%'
    ) THEN
        ALTER TABLE ticket ALTER COLUMN etat TYPE VARCHAR(15);
    END IF;

    IF EXISTS (
        SELECT 1
        FROM pg_attribute
        WHERE attrelid = 'journal_commande'::regclass
          AND attname IN ('etat_avant', 'etat_apres')
          AND NOT attisdropped
          AND format_type(atttypid, atttypmod) NOT LIKE 'character varying%'
    ) THEN
        ALTER TABLE journal_commande
            ALTER COLUMN etat_avant TYPE VARCHAR(15),
            ALTER COLUMN etat_apres TYPE VARCHAR(15);
    END IF;
END
$$;

COMMIT;
