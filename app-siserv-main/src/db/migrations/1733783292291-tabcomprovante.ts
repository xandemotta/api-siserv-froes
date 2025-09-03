import { MigrationInterface, QueryRunner } from "typeorm";

export class Tabcomprovante1733783292291 implements MigrationInterface {
    name = 'Tabcomprovante1733783292291'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer NOT NULL, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at" FROM "tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "tabcomprovante"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabcomprovante" RENAME TO "tabcomprovante"`);
        await queryRunner.query(`CREATE TABLE "temporary_tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at" FROM "tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "tabcomprovante"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabcomprovante" RENAME TO "tabcomprovante"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabcomprovante" RENAME TO "temporary_tabcomprovante"`);
        await queryRunner.query(`CREATE TABLE "tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer NOT NULL, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at" FROM "temporary_tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "temporary_tabcomprovante"`);
        await queryRunner.query(`ALTER TABLE "tabcomprovante" RENAME TO "temporary_tabcomprovante"`);
        await queryRunner.query(`CREATE TABLE "tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer NOT NULL, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabcomprovante"("id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "key", "documentType", "localcompleto", "nomearquivo", "created_at", "updated_at" FROM "temporary_tabcomprovante"`);
        await queryRunner.query(`DROP TABLE "temporary_tabcomprovante"`);
    }

}
