import { MigrationInterface, QueryRunner } from "typeorm";

export class Tabcomprovante1738270191655 implements MigrationInterface {
    name = 'Tabcomprovante1738270191655'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "noviagem" integer, "nominuta" integer)`);
        await queryRunner.query(`INSERT INTO "temporary_tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at", "noviagem") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at", "noviagem" FROM "tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "tabcomprovante"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabcomprovante" RENAME TO "tabcomprovante"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabcomprovante" RENAME TO "temporary_tabcomprovante"`);
        await queryRunner.query(`CREATE TABLE "tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "noviagem" integer)`);
        await queryRunner.query(`INSERT INTO "tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at", "noviagem") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at", "noviagem" FROM "temporary_tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "temporary_tabcomprovante"`);
    }

}
