import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemEtapaDescr1733754947872 implements MigrationInterface {
    name = 'TabviagemEtapaDescr1733754947872'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at" FROM "tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_descr"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa_descr" RENAME TO "tabviagem_etapa_descr"`);
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "etapa_descr0" varchar NOT NULL, "etapa_descr1" varchar NOT NULL, "etapa_descr2" varchar NOT NULL, "etapa_descr3" varchar NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at" FROM "tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_descr"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa_descr" RENAME TO "tabviagem_etapa_descr"`);
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "etapa_descr0" varchar NOT NULL, "etapa_descr1" varchar NOT NULL, "etapa_descr2" varchar NOT NULL, "etapa_descr3" varchar NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at", "etapa_descr0", "etapa_descr1", "etapa_descr2", "etapa_descr3") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at", "etapa_descr0", "etapa_descr1", "etapa_descr2", "etapa_descr3" FROM "tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_descr"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa_descr" RENAME TO "tabviagem_etapa_descr"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa_descr" RENAME TO "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "etapa_descr0" varchar NOT NULL, "etapa_descr1" varchar NOT NULL, "etapa_descr2" varchar NOT NULL, "etapa_descr3" varchar NOT NULL)`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at", "etapa_descr0", "etapa_descr1", "etapa_descr2", "etapa_descr3") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at", "etapa_descr0", "etapa_descr1", "etapa_descr2", "etapa_descr3" FROM "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa_descr" RENAME TO "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at" FROM "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa_descr" RENAME TO "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "nome" varchar NOT NULL, "tipo" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa_descr"("id", "id_user", "id_sync", "id_company", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "created_at", "updated_at" FROM "temporary_tabviagem_etapa_descr"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa_descr"`);
    }

}
