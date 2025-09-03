import { MigrationInterface, QueryRunner } from "typeorm";

export class TabviagemCompr1733776535868 implements MigrationInterface {
    name = 'TabviagemCompr1733776535868'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabcli_email" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "nocli" integer NOT NULL, "nomcli" varchar, "cgccli" varchar, "email" varchar, "tipoemail" varchar, "notipfre" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabcli_email"("id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at" FROM "tabcli_email"`);
        await queryRunner.query(`DROP TABLE "tabcli_email"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabcli_email" RENAME TO "tabcli_email"`);
        await queryRunner.query(`CREATE TABLE "tabviagem_compr" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "noviagem" integer NOT NULL, "itemetapa" integer, "recebedor" varchar, "imagem" varchar, "compr_entrega" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "temporary_tabcli_email" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "nocli" integer NOT NULL, "nomcli" varchar, "cgccli" varchar, "email" varchar, "tipoemail" varchar, "notipfre" integer, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "temporary_tabcli_email"("id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at" FROM "tabcli_email"`);
        await queryRunner.query(`DROP TABLE "tabcli_email"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabcli_email" RENAME TO "tabcli_email"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabcli_email" RENAME TO "temporary_tabcli_email"`);
        await queryRunner.query(`CREATE TABLE "tabcli_email" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "nocli" integer NOT NULL, "nomcli" varchar, "cgccli" varchar, "email" varchar, "tipoemail" varchar, "notipfre" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabcli_email"("id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at" FROM "temporary_tabcli_email"`);
        await queryRunner.query(`DROP TABLE "temporary_tabcli_email"`);
        await queryRunner.query(`DROP TABLE "tabviagem_compr"`);
        await queryRunner.query(`ALTER TABLE "tabcli_email" RENAME TO "temporary_tabcli_email"`);
        await queryRunner.query(`CREATE TABLE "tabcli_email" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar, "id_sync" varchar, "id_company" varchar, "nocli" integer NOT NULL, "nomcli" varchar, "cgccli" varchar, "email" varchar, "tipoemail" varchar, "notipfre" integer NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabcli_email"("id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at") SELECT "id", "id_user", "id_sync", "id_company", "nocli", "nomcli", "cgccli", "email", "tipoemail", "notipfre", "created_at", "updated_at" FROM "temporary_tabcli_email"`);
        await queryRunner.query(`DROP TABLE "temporary_tabcli_email"`);
    }

}
