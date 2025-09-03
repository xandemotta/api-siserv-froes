import { MigrationInterface, QueryRunner } from "typeorm";

export class Tabuser1740429879081 implements MigrationInterface {
    name = 'Tabuser1740429879081'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "userType" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "accessToken" varchar, "last_login" date)`);
        await queryRunner.query(`INSERT INTO "temporary_tabuser"("id", "id_user", "name", "cpf", "userType", "created_at", "updated_at") SELECT "id", "id_user", "name", "cpf", "userType", "created_at", "updated_at" FROM "tabuser"`);
        await queryRunner.query(`DROP TABLE "tabuser"`);
        await queryRunner.query(`ALTER TABLE "temporary_tabuser" RENAME TO "tabuser"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tabuser" RENAME TO "temporary_tabuser"`);
        await queryRunner.query(`CREATE TABLE "tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "userType" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "tabuser"("id", "id_user", "name", "cpf", "userType", "created_at", "updated_at") SELECT "id", "id_user", "name", "cpf", "userType", "created_at", "updated_at" FROM "temporary_tabuser"`);
        await queryRunner.query(`DROP TABLE "temporary_tabuser"`);
    }

}
