import { MigrationInterface, QueryRunner } from "typeorm";

export class Tables1732652118648 implements MigrationInterface {
    name = 'Tables1732652118648'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tabsync" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "table_name" varchar NOT NULL, "operation" varchar NOT NULL, "data" text NOT NULL, "status" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "userType" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "tabviagem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "statusviagem" varchar, "data" date, "placacav" varchar, "placacar" varchar, "placacar2" varchar, "kmpercorrer" varchar, "peso_carga" float, "especie" varchar, "prod_pred" varchar, "vlr_mot" float, "app_situacao" integer, "end_coleta" varchar, "end_entrega" varchar, "nomcli_tom" varchar, "nomcli_contr" varchar, "nomcid_ori" varchar, "ufcid_ori" varchar, "nomcid_dest" varchar, "ufcid_dest" varchar, "tipo_reboque" varchar, "tipo_reboque2" varchar, "dataagend" varchar, "horaagend" varchar, "datacoleta" varchar, "horacoleta" varchar, "list_ctrc" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tabviagem"`);
        await queryRunner.query(`DROP TABLE "tabuser"`);
        await queryRunner.query(`DROP TABLE "tabsync"`);
    }

}
