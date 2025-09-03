import 'reflect-metadata'
import { DataSource } from 'typeorm/browser'
import { migrations } from './migrations'
import { dbTables } from './tables'

export const AppDataSource = new DataSource({
    type: 'react-native',
    location: './src/db/',
    database: 'database.sqlite3',
    migrations: migrations,
    entities: dbTables,
    logging: false,
    synchronize: false,
    migrationsRun: true,
})
