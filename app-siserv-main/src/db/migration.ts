import 'reflect-metadata'
import { dbTables } from './tables'
import { DataSource } from 'typeorm'
import { migrations } from './migrations'

export const MigrationDataSource = new DataSource({
    type: 'sqlite',
    database: './src/db/database.sqlite3',
    entities: dbTables,
    migrations: migrations,
    logging: true,
    synchronize: false,
})
