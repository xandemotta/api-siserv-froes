import { MigrationInterface, QueryRunner } from "typeorm";

export class TabfollowApp1738675731873 implements MigrationInterface {
    name = 'TabfollowApp1738675731873'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabfollow_app" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "data" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabfollow_app"`);
    }

}
