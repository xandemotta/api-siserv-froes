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
export class TABVIAGEM_ETAPA {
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
    item: number

    @Column({ type: 'int' })
    sequencia: number

    @Column({ type: 'int' })
    noetapa: number

    @Column({ type: 'int', nullable: true })
    notipfre: number

    @Column({ type: 'int', nullable: true })
    nomovtra: number

    @Column({ type: 'int', nullable: true })
    nominuta: number

    @Column({ type: 'varchar', nullable: true })
    nocontainner: string

    @Column({ type: 'int', nullable: true })
    app_situacao?: number

    @Column({ type: 'varchar', nullable: true })
    nomcli_tom?: string

    @Column({ type: 'varchar', nullable: true })
    processocliente?: string

    @Column({ type: 'varchar', nullable: true })
    docfiscal?: string

    @Column({ type: 'varchar', nullable: true })
    cancelar?: string

    @Column({ type: 'varchar', nullable: true })
    cancelar_motivo?: string

    @Column({ type: 'date', nullable: true })
    cancelar_data?: Date

    @Column({ type: 'varchar', nullable: true })
    reentrega?: string

    @Column({ type: 'varchar', nullable: true })
    reentrega_motivo?: string

    @Column({ type: 'date', nullable: true })
    reentrega_data?: Date

    @Column({ type: 'varchar', nullable: true })
    nometapa?: string

    @Column({ type: 'varchar', nullable: true })
    destino?: string

    @Column({ type: 'varchar', nullable: true })
    endereco?: string

    @Column({ type: 'varchar', nullable: true })
    cep?: string

    @Column({ type: 'date', nullable: true })
    datareg?: Date

    @Column({ type: 'varchar', nullable: true })
    padraocoleta?: string

    @Column({ type: 'varchar', nullable: true })
    padraoentrega?: string

    @Column({ type: 'varchar', nullable: true })
    padraoestufagem?: string

    @Column({ type: 'varchar', nullable: true })
    padraoretorno?: string

    @Column({ type: 'varchar', nullable: true })
    lista_nf?: string

    @Column({ type: 'varchar', nullable: true })
    lista_mdfe?: string

    @Column({ type: 'varchar', nullable: true })
    lista_cte?: string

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
        if (!TABVIAGEM_ETAPA.syncRepository) return
        await TABVIAGEM_ETAPA.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA',
            operation: 'INSERT',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterUpdate()
    async logUpdate() {
        if (!TABVIAGEM_ETAPA.syncRepository) return
        await TABVIAGEM_ETAPA.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA',
            operation: 'UPDATE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }

    @AfterRemove()
    async logDelete() {
        if (!TABVIAGEM_ETAPA.syncRepository) return
        await TABVIAGEM_ETAPA.syncRepository.insert({
            table_name: 'TABVIAGEM_ETAPA',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}
