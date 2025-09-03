import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemEtapaResp1733702206279 implements MigrationInterface {
    name = 'TabviagemEtapaResp1733702206279'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa_resp" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "itemetapa" integer NOT NULL, "item" integer NOT NULL, "tipo" integer NOT NULL, "data" date, "km" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar)`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa_resp"("id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company") SELECT "id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company" FROM "tabviagem_etapa_resp"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_resp"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa_resp" RENAME TO "tabviagem_etapa_resp"`);
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa_resp" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "itemetapa" integer NOT NULL, "item" integer, "tipo" integer NOT NULL, "data" date, "km" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar)`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa_resp"("id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company") SELECT "id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company" FROM "tabviagem_etapa_resp"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_resp"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa_resp" RENAME TO "tabviagem_etapa_resp"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa_resp" RENAME TO "temporary_tabviagem_etapa_resp"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_resp" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "itemetapa" integer NOT NULL, "item" integer NOT NULL, "tipo" integer NOT NULL, "data" date, "km" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar)`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa_resp"("id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company") SELECT "id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company" FROM "temporary_tabviagem_etapa_resp"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa_resp"`);
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa_resp" RENAME TO "temporary_tabviagem_etapa_resp"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_resp" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "itemetapa" integer NOT NULL, "item" integer NOT NULL, "tipo" integer NOT NULL, "data" date, "km" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar)`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa_resp"("id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company") SELECT "id", "noviagem", "itemetapa", "item", "tipo", "data", "km", "created_at", "updated_at", "id_user", "id_sync", "id_company" FROM "temporary_tabviagem_etapa_resp"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa_resp"`);
    }

}
