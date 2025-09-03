import { MigrationInterface, QueryRunner } from 'typeorm'

export class TabfollowApp1740687134086 implements MigrationInterface {
    name = 'TabfollowApp1740687134086'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "temporary_tabfollow_app" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "data" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "itemetapa" integer, "item" integer, "tipo" integer)`
        )
        await queryRunner.query(
            `INSERT INTO "temporary_tabfollow_app"("id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at" FROM "tabfollow_app"`
        )
        await queryRunner.query(`DROP TABLE "tabfollow_app"`)
        await queryRunner.query(
            `ALTER TABLE "temporary_tabfollow_app" RENAME TO "tabfollow_app"`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "tabfollow_app" RENAME TO "temporary_tabfollow_app"`
        )
        await queryRunner.query(
            `CREATE TABLE "tabfollow_app" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "data" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`
        )
        await queryRunner.query(
            `INSERT INTO "tabfollow_app"("id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "data", "created_at", "updated_at" FROM "temporary_tabfollow_app"`
        )
        await queryRunner.query(`DROP TABLE "temporary_tabfollow_app"`)
    }
}
