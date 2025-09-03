import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    AfterRemove,
    AfterUpdate,
    AfterInsert,
} from 'typeorm'

@Entity()
export class TABCOMPROVANTE {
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

    @Column({ type: 'int', nullable: true })
    noviagem: number | null

    @Column({ type: 'int', nullable: true })
    nominuta: number | null

    @Column({ type: 'int', nullable: true })
    key: number | null

    @Column('varchar', { nullable: true })
    documentType: string | null

    @Column({ type: 'text', nullable: true })
    localcompleto: string | null

    @Column({ type: 'text', nullable: true })
    nomearquivo: string | null

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABCOMPROVANTE.syncRepository) return
        await TABCOMPROVANTE.syncRepository.insert({
            table_name: 'TABCOMPROVANTE',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABCOMPROVANTE.syncRepository) return
        await TABCOMPROVANTE.syncRepository.insert({
            table_name: 'TABCOMPROVANTE',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterRemove()
    async logDelete() {
        if (!TABCOMPROVANTE.syncRepository) return
        await TABCOMPROVANTE.syncRepository.insert({
            table_name: 'TABCOMPROVANTE',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}
