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
export class TABVIAGEM_COMPR {
    private static syncRepository: any

    static setSyncRepository(repository: any) {
        this.syncRepository = repository
    }

    @PrimaryGeneratedColumn()
    id: number

    @Column('varchar', { nullable: true })
    id_user: string

    //api-siserv-auth id
    @Column('varchar', { nullable: true })
    id_sync: string

    @Column('varchar', { nullable: true })
    id_company: string

    @Column({ type: 'int' })
    noviagem: number

    @Column({ type: 'int', nullable: true })
    itemetapa: number | null

    @Column({ type: 'varchar', nullable: true })
    recebedor: string | null

    @Column({ type: 'text', nullable: true })
    imagem: string | null

    @Column({ type: 'varchar', nullable: true })
    compr_entrega: string | null

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABVIAGEM_COMPR.syncRepository) return
        await TABVIAGEM_COMPR.syncRepository.insert({
            table_name: 'TABVIAGEM_COMPR',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABVIAGEM_COMPR.syncRepository) return
        await TABVIAGEM_COMPR.syncRepository.insert({
            table_name: 'TABVIAGEM_COMPR',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterRemove()
    async logDelete() {
        if (!TABVIAGEM_COMPR.syncRepository) return
        await TABVIAGEM_COMPR.syncRepository.insert({
            table_name: 'TABVIAGEM_COMPR',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}
