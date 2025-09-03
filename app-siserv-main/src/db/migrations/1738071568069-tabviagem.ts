import { MigrationInterface, QueryRunner } from 'typeorm'

export class Tabviagem1738071568069 implements MigrationInterface {
    name = 'Tabviagem1738071568069'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "temporary_tabsync" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "table_name" varchar NOT NULL, "operation" varchar NOT NULL, "data" text NOT NULL, "status" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "message" text)`
        )
        await queryRunner.query(
            `INSERT INTO "temporary_tabsync"("id", "table_name", "operation", "data", "status", "created_at", "updated_at") SELECT "id", "table_name", "operation", "data", "status", "created_at", "updated_at" FROM "tabsync"`
        )
        await queryRunner.query(`DROP TABLE "tabsync"`)
        await queryRunner.query(
            `ALTER TABLE "temporary_tabsync" RENAME TO "tabsync"`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "tabsync" RENAME TO "temporary_tabsync"`
        )
        await queryRunner.query(
            `CREATE TABLE "tabsync" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "table_name" varchar NOT NULL, "operation" varchar NOT NULL, "data" text NOT NULL, "status" varchar NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`
        )
        await queryRunner.query(
            `INSERT INTO "tabsync"("id", "table_name", "operation", "data", "status", "created_at", "updated_at") SELECT "id", "table_name", "operation", "data", "status", "created_at", "updated_at" FROM "temporary_tabsync"`
        )
        await queryRunner.query(`DROP TABLE "temporary_tabsync"`)
    }
}
