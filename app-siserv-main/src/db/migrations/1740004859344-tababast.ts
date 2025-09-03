import { MigrationInterface, QueryRunner } from "typeorm";

export class Tababast1740004859344 implements MigrationInterface {
    name = 'Tababast1740004859344'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tababast" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "id_sync" varchar, "id_company" integer, "noabast" integer NOT NULL, "datareg" date, "nf" integer, "nocli_posto" integer, "dataemi" date, "vlrtotal" float, "usuario" varchar, "nopg" integer, "noparc" integer, "km" integer, "placacav" varchar, "nomot" integer, "noacert" integer, "acert_pago" integer, "datavcto_prev" date, "nositveic" integer, "ajuste" varchar, "nofre" integer, "chavenfe" varchar, "itemterc" integer, "noitemterc" integer, "noemp" integer, "nodes" integer, "noviagem" integer, "isentarcob" varchar, "vlrdesconto" float, "codigotransacao" varchar, "integrador" varchar, "noabastaut" integer, "obs" varchar, "nointegrador" integer, "prelancamento" varchar, "gen_docs" integer, "noabast_princ" integer, "compl" varchar, "cupom" varchar, "noacertterc" integer, "dataabast" date, "nfserie" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "tababast"`);
    }

}
