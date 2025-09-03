import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemEtapaDescr1733753749062 implements MigrationInterface {
    name = 'TabviagemEtapaDescr1733753749062'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_descr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "nome" varchar NOT NULL, "tipo" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_descr"`);
    }

}
