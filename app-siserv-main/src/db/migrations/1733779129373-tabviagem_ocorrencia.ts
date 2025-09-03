import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemOcorrencia1733779129373 implements MigrationInterface {
    name = 'TabviagemOcorrencia1733779129373'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabviagem_ocorrencia" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "id_ocorrencia" integer, "itemetapa" integer NOT NULL, "data" varchar, "latitude" varchar, "longitude" varchar, "descricao" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabviagem_ocorrencia"`);
    }

}
