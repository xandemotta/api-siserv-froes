import { MigrationInterface, QueryRunner } from "typeorm";

export class Tabcomprovante1733782638509 implements MigrationInterface {
    name = 'Tabcomprovante1733782638509'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabcomprovante" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "key" integer NOT NULL, "documentType" varchar, "localcompleto" text, "nomearquivo" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabcomprovante"`);
    }

}
