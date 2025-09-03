import { MigrationInterface, QueryRunner } from "typeorm";

export class Tabrotas1741111352583 implements MigrationInterface {
    name = 'Tabrotas1741111352583'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabrotas" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "data" text, "origin_lat" integer, "origin_long" integer, "destination_lat" integer, "destination_long" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "temporary_tabfollow_app" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "data" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "itemetapa" integer, "item" integer, "tipo" integer)`);
        await queryRunner.query(`INSERT INTO "temporary_tabfollow_app"("id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at", "itemetapa", "item", "tipo") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at", "itemetapa", "item", "tipo" FROM "tabfollow_app"`);
        await queryRunner.query(`DROP TABLE "tabfollow_app"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabfollow_app" RENAME TO "tabfollow_app"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabfollow_app" RENAME TO "temporary_tabfollow_app"`);
        await queryRunner.query(`CREATE TABLE "tabfollow_app" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "data" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "itemetapa" integer NOT NULL, "item" integer, "tipo" integer NOT NULL)`);
        await queryRunner.query(`INSERT INTO "tabfollow_app"("id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at", "itemetapa", "item", "tipo") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at", "itemetapa", "item", "tipo" FROM "temporary_tabfollow_app"`);
        await queryRunner.query(`DROP TABLE "temporary_tabfollow_app"`);
        await queryRunner.query(`DROP TABLE "tabrotas"`);
    }

}
