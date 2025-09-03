import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemEtapa1733515517427 implements MigrationInterface {
    name = 'TabviagemEtapa1733515517427'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_etapa" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "nomovtra" integer, "item" integer NOT NULL, "sequencia" integer NOT NULL, "noetapa" integer NOT NULL, "app_situacao" integer, "processocliente" varchar, "docfiscal" varchar, "cancelar" varchar, "cancelar_motivo" varchar, "reentrega" varchar, "reentrega_motivo" varchar, "nometapa" varchar, "destino" varchar, "endereco" varchar, "cep" varchar, "datareg" date, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "nominuta" integer, "padraocoleta" varchar, "padraoentrega" varchar, "padraoestufagem" varchar, "padraoretorno" varchar, "lista_nf" varchar, "lista_mdfe" varchar, "lista_cte" varchar)`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_etapa"("id", "noviagem", "nomovtra", "item", "sequencia", "noetapa", "app_situacao", "processocliente", "docfiscal", "cancelar", "cancelar_motivo", "reentrega", "reentrega_motivo", "nometapa", "destino", "endereco", "cep", "datareg", "created_at", "updated_at", "id_user", "id_sync", "id_company", "nominuta") SELECT "id", "noviagem", "nomovtra", "item", "sequencia", "noetapa", "app_situacao", "processocliente", "docfiscal", "cancelar", "cancelar_motivo", "reentrega", "reentrega_motivo", "nometapa", "destino", "endereco", "cep", "datareg", "created_at", "updated_at", "id_user", "id_sync", "id_company", "nominuta" FROM "tabviagem_etapa"`);
        await queryRunner.query(`DROP TABLE "tabviagem_etapa"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_etapa" RENAME TO "tabviagem_etapa"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabviagem_etapa" RENAME TO "temporary_tabviagem_etapa"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_etapa" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "noviagem" integer NOT NULL, "nomovtra" integer, "item" integer NOT NULL, "sequencia" integer NOT NULL, "noetapa" integer NOT NULL, "app_situacao" integer, "processocliente" varchar, "docfiscal" varchar, "cancelar" varchar, "cancelar_motivo" varchar, "reentrega" varchar, "reentrega_motivo" varchar, "nometapa" varchar, "destino" varchar, "endereco" varchar, "cep" varchar, "datareg" date, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "nominuta" integer)`);
        await queryRunner.query(`INSERT INTO "tabviagem_etapa"("id", "noviagem", "nomovtra", "item", "sequencia", "noetapa", "app_situacao", "processocliente", "docfiscal", "cancelar", "cancelar_motivo", "reentrega", "reentrega_motivo", "nometapa", "destino", "endereco", "cep", "datareg", "created_at", "updated_at", "id_user", "id_sync", "id_company", "nominuta") SELECT "id", "noviagem", "nomovtra", "item", "sequencia", "noetapa", "app_situacao", "processocliente", "docfiscal", "cancelar", "cancelar_motivo", "reentrega", "reentrega_motivo", "nometapa", "destino", "endereco", "cep", "datareg", "created_at", "updated_at", "id_user", "id_sync", "id_company", "nominuta" FROM "temporary_tabviagem_etapa"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_etapa"`);
    }

}
