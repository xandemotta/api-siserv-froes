import { MigrationInterface, QueryRunner } from 'typeorm'

export class Tabuser1740430220530 implements MigrationInterface {
    name = 'Tabuser1740430220530'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "temporary_tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "last_login" date, "user_type" varchar, "third_party" boolean, "access_token" varchar)`
        )
        await queryRunner.query(
            `INSERT INTO "temporary_tabuser"("id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token") SELECT "id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token" FROM "tabuser"`
        )
        await queryRunner.query(`DROP TABLE "tabuser"`)
        await queryRunner.query(
            `ALTER TABLE "temporary_tabuser" RENAME TO "tabuser"`
        )
        await queryRunner.query(
            `CREATE TABLE "temporary_tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "last_login" date, "user_type" varchar, "third_party" boolean, "access_token" varchar)`
        )
        await queryRunner.query(
            `INSERT INTO "temporary_tabuser"("id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token") SELECT "id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token" FROM "tabuser"`
        )
        await queryRunner.query(`DROP TABLE "tabuser"`)
        await queryRunner.query(
            `ALTER TABLE "temporary_tabuser" RENAME TO "tabuser"`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "tabuser" RENAME TO "temporary_tabuser"`
        )
        await queryRunner.query(
            `CREATE TABLE "tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "last_login" date, "user_type" varchar, "third_party" boolean, "access_token" varchar)`
        )
        await queryRunner.query(
            `INSERT INTO "tabuser"("id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token") SELECT "id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token" FROM "temporary_tabuser"`
        )
        await queryRunner.query(`DROP TABLE "temporary_tabuser"`)
        await queryRunner.query(
            `ALTER TABLE "tabuser" RENAME TO "temporary_tabuser"`
        )
        await queryRunner.query(
            `CREATE TABLE "tabuser" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "id_user" varchar NOT NULL, "name" varchar, "cpf" varchar, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "last_login" date, "user_type" varchar, "third_party" boolean, "access_token" varchar)`
        )
        await queryRunner.query(
            `INSERT INTO "tabuser"("id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token") SELECT "id", "id_user", "name", "cpf", "created_at", "updated_at", "last_login", "user_type", "third_party", "access_token" FROM "temporary_tabuser"`
        )
        await queryRunner.query(`DROP TABLE "temporary_tabuser"`)
    }
}
