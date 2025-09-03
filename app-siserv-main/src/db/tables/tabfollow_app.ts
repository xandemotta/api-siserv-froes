import {
    AfterInsert,
    AfterRemove,
    AfterUpdate,
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABFOLLOW_APP {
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
    itemetapa: number

    @Column({ type: 'int', nullable: true })
    item: number

    @Column({ type: 'int', nullable: true })
    tipo: number

    @Column({ type: 'text', nullable: true })
    data: string | null

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABFOLLOW_APP.syncRepository) return
        await TABFOLLOW_APP.syncRepository.insert({
            table_name: 'TABFOLLOW_APP',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABFOLLOW_APP.syncRepository) return
        await TABFOLLOW_APP.syncRepository.insert({
            table_name: 'TABFOLLOW_APP',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterRemove()
    async logDelete() {
        if (!TABFOLLOW_APP.syncRepository) return
        await TABFOLLOW_APP.syncRepository.insert({
            table_name: 'TABFOLLOW_APP',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}
