import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    AfterInsert,
    AfterRemove,
    AfterUpdate,
} from 'typeorm'

@Entity()
export class TABVIAGEM_OCORRENCIA {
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
    id_ocorrencia?: number

    @Column({ type: 'int' })
    itemetapa: number

    @Column({ type: 'varchar', nullable: true })
    data: string

    @Column({ type: 'varchar', nullable: true })
    latitude: string

    @Column({ type: 'varchar', nullable: true })
    longitude: string

    @Column({ type: 'varchar', nullable: true })
    descricao?: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABVIAGEM_OCORRENCIA.syncRepository) return
        await TABVIAGEM_OCORRENCIA.syncRepository.insert({
            table_name: 'TABVIAGEM_OCORRENCIA',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })

        console.log('logInsert')
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABVIAGEM_OCORRENCIA.syncRepository) return
        await TABVIAGEM_OCORRENCIA.syncRepository.insert({
            table_name: 'TABVIAGEM_OCORRENCIA',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
        console.log('logUpdate')
    }

    @AfterRemove()
    async logDelete() {
        if (!TABVIAGEM_OCORRENCIA.syncRepository) return
        await TABVIAGEM_OCORRENCIA.syncRepository.insert({
            table_name: 'TABVIAGEM_OCORRENCIA',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
        console.log('logDelete')
    }
}
