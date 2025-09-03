import { MigrationInterface, QueryRunner } from "typeorm";

export class TabcliEmail1733769887499 implements MigrationInterface {
    name = 'TabcliEmail1733769887499'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabcli_email" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "nocli" integer NOT NULL, "nomcli" varchar, "cgccli" varchar, "email" varchar, "tipoemail" varchar, "notipfre" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabcli_email"`);
    }

}
