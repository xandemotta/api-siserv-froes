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
export class TABVIAGEM {
    private static syncRepository: any

    static setSyncRepository(repository: any) {
        this.syncRepository = repository
    }

    //local id
    @PrimaryGeneratedColumn()
    id: number

    @Column('varchar')
    id_user: string

    //api-siserv-auth id
    @Column('varchar', { nullable: true })
    id_sync: string

    @Column('varchar', { nullable: true })
    id_company: string

    @Column('int')
    noviagem: number

    @Column('varchar', { nullable: true })
    statusviagem: string

    @Column('date', { nullable: true })
    data: string

    @Column('varchar', { nullable: true })
    placacav: string

    @Column('varchar', { nullable: true })
    placacar: string

    @Column('varchar', { nullable: true })
    placacar2: string

    @Column('varchar', { nullable: true })
    kmpercorrer: string

    @Column('float', { nullable: true })
    peso_carga: number

    @Column('varchar', { nullable: true })
    especie: string

    @Column('varchar', { nullable: true })
    prod_pred: string

    @Column('varchar', { nullable: true })
    nommot: string

    @Column('float', { nullable: true })
    vlr_mot: number

    @Column('int', { nullable: true })
    app_situacao: number

    @Column('varchar', { nullable: true })
    end_coleta: string

    @Column('varchar', { nullable: true })
    end_entrega: string

    @Column('int', { nullable: true })
    nocli_tom: number

    @Column('varchar', { nullable: true })
    nomcli_tom: string

    @Column('varchar', { nullable: true })
    nomcli_contr: string

    @Column('varchar', { nullable: true })
    nomcid_ori: string

    @Column('varchar', { nullable: true })
    ufcid_ori: string

    @Column('varchar', { nullable: true })
    nomcid_dest: string

    @Column('varchar', { nullable: true })
    ufcid_dest: string

    @Column('varchar', { nullable: true })
    tipo_reboque: string

    @Column('varchar', { nullable: true })
    tipo_reboque2: string

    @Column('varchar', { nullable: true })
    dataagend: string

    @Column('varchar', { nullable: true })
    horaagend: string

    @Column('varchar', { nullable: true })
    datacoleta: string

    @Column('varchar', { nullable: true })
    horacoleta: string

    @Column('varchar', { nullable: true })
    list_ctrc: string

    @Column('varchar', { nullable: true })
    app_justif_cancelamento: string

    @Column('varchar', { nullable: true })
    nfaemp: string

    @Column('varchar', { nullable: true })
    cpfmot: string

    @Column('varchar', { nullable: true })
    controle_cntr: string

    @Column('varchar', { nullable: true })
    local_agend: string

    @Column('varchar', { nullable: true })
    local_vazio: string

    @Column('varchar', { nullable: true })
    datavazio: string

    @Column('varchar', { nullable: true })
    datacoletavazio: string

    @Column('varchar', { nullable: true })
    datademurge: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABVIAGEM.syncRepository) return
        await TABVIAGEM.syncRepository.insert({
            table_name: 'TABVIAGEM',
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
        if (!TABVIAGEM.syncRepository) return
        await TABVIAGEM.syncRepository.insert({
            table_name: 'TABVIAGEM',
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
        if (!TABVIAGEM.syncRepository) return
        await TABVIAGEM.syncRepository.insert({
            table_name: 'TABVIAGEM',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
        console.log('logDelete')
    }
}
