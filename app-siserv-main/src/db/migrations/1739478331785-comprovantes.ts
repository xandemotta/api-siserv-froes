import { MigrationInterface, QueryRunner } from "typeorm";

export class Comprovantes1739478331785 implements MigrationInterface {
    name = 'Comprovantes1739478331785'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_compr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "itemetapa" integer, "recebedor" varchar, "imagem" varchar, "compr_entrega" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_compr"("id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at" FROM "tabviagem_compr"`);
        await queryRunner.query(`DROP TABLE "tabviagem_compr"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_compr" RENAME TO "tabviagem_compr"`);
        await queryRunner.query(`CREATE TABLE "temporary_tabviagem_compr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "itemetapa" integer, "recebedor" varchar, "imagem" text, "compr_entrega" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabviagem_compr"("id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at" FROM "tabviagem_compr"`);
        await queryRunner.query(`DROP TABLE "tabviagem_compr"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabviagem_compr" RENAME TO "tabviagem_compr"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabviagem_compr" RENAME TO "temporary_tabviagem_compr"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_compr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "itemetapa" integer, "recebedor" varchar, "imagem" varchar, "compr_entrega" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabviagem_compr"("id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at" FROM "temporary_tabviagem_compr"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_compr"`);
        await queryRunner.query(`ALTER TABLE "tabviagem_compr" RENAME TO "temporary_tabviagem_compr"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_compr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "itemetapa" integer, "recebedor" varchar, "imagem" varchar, "compr_entrega" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabviagem_compr"("id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "noviagem", "itemetapa", "recebedor", "imagem", "compr_entrega", "created_at", "updated_at" FROM "temporary_tabviagem_compr"`);
        await queryRunner.query(`DROP TABLE "temporary_tabviagem_compr"`);
    }

}
