import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemEtapa1732740970962 implements MigrationInterface {
    name = 'TabviagemEtapa1732740970962'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "nomovtra" varchar NOT NULL, "item" integer NOT NULL, "sequencia" integer NOT NULL, "noetapa" integer NOT NULL, "app_situacao" integer, "processocliente" varchar, "docfiscal" varchar, "cancelar" varchar, "cancelar_motivo" varchar, "reentrega" varchar, "reentrega_motivo" varchar, "nometapa" varchar, "destino" varchar, "endereco" varchar, "cep" varchar, "datareg" date, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa_resp" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "itemetapa" integer NOT NULL, "item" integer NOT NULL, "tipo" integer NOT NULL, "data" date, "km" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabviagem_etapa_resp"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa"`);
    }

}
