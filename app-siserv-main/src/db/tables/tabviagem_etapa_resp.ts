import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    AfterInsert,
    AfterUpdate,
    AfterRemove,
} from 'typeorm'

@Entity()
export class TABVIAGEM_ETAPA_RESP {
    private static syncRepository: any

    static setSyncRepository(repository: any) {
        this.syncRepository = repository
    }

    @PrimaryGeneratedColumn()
    id: number

    @Column('varchar')
    id_user: string

    //api-siserv-auth id
    @Column('varchar', { nullable: true })
    id_sync: string

    @Column('varchar', { nullable: true })
    id_company: string

    @Column({ type: 'int' })
    noviagem: number

    @Column({ type: 'int' })
    itemetapa: number

    @Column({ type: 'int', nullable: true })
    item: number

    @Column({ type: 'int' })
    tipo: number

    @Column({ type: 'date', nullable: true })
    data?: Date

    @Column({ type: 'int', nullable: true })
    km?: number

    @Column({ type: 'varchar', nullable: true })
    concluido?: string | null

    @Column({ type: 'varchar', nullable: true })
    latitude?: string

    @Column({ type: 'varchar', nullable: true })
    longitude?: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABVIAGEM_ETAPA_RESP.syncRepository) return
        await TABVIAGEM_ETAPA_RESP.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA_RESP',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABVIAGEM_ETAPA_RESP.syncRepository) return
        await TABVIAGEM_ETAPA_RESP.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA_RESP',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterRemove()
    async logDelete() {
        if (!TABVIAGEM_ETAPA_RESP.syncRepository) return
        await TABVIAGEM_ETAPA_RESP.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA_RESP',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}
