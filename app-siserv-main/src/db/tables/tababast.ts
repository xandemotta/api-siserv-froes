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
export class TABABAST {
    private static syncRepository: any
    
    static setSyncRepository(repository: any) {
        this.syncRepository = repository;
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

    @Column('int', { nullable: true })
    noabast: number
    
    @Column('date', { nullable: true })
    datareg: string

    @Column('int', { nullable: true })
    nf: number

    @Column('int', { nullable: true })
    nocli_posto: number

    @Column('date', { nullable: true })
    dataemi: string
    
    @Column('float', { nullable: true })
    vlrtotal: number

    @Column('varchar', { nullable: true })
    usuario: string
    
    @Column('int', { nullable: true })
    nopg: number

    @Column('int', { nullable: true })
    noparc: number

    @Column('int', { nullable: true })
    km: number

    @Column('varchar', { nullable: true })
    placacav: string

    @Column('int', { nullable: true })
    nomot: number

    @Column('int', { nullable: true })
    noacert: number

    @Column('int', { nullable: true })
    acert_pago: number

    @Column('date', { nullable: true })
    datavcto_prev: string

    @Column('int', { nullable: true })
    nositveic: number

    @Column('varchar', { nullable: true })
    ajuste: string

    @Column('int', { nullable: true })
    nofre: number

    @Column('varchar', { nullable: true })
    chavenfe: string

    @Column('int', { nullable: true })
    itemterc: number

    @Column('int', { nullable: true })
    noitemterc: number

    @Column('int', { nullable: true })
    noemp: number

    @Column('int', { nullable: true })
    nodes: number

    @Column('int', { nullable: true })
    noviagem: number

    @Column('varchar', { nullable: true })
    isentarcob: string

    @Column('float', { nullable: true })
    vlrdesconto: number

    @Column('varchar', { nullable: true })
    codigotransacao: string

    @Column('varchar', { nullable: true })
    integrador: string

    @Column('int', { nullable: true })
    noabastaut: number

    @Column('varchar', { nullable: true })
    obs: string

    @Column('int', { nullable: true })
    nointegrador: number

    @Column('varchar', { nullable: true })
    prelancamento: string

    @Column('int', { nullable: true })
    gen_docs: number

    @Column('int', { nullable: true })
    noabast_princ: number

    @Column('varchar', { nullable: true })
    compl: string

    @Column('varchar', { nullable: true })
    cupom: string

    @Column('int', { nullable: true })
    noacertterc: number

    @Column('date', { nullable: true })
    dataabast: string

    @Column('int', { nullable: true })
    nfserie: number

    @Column('float')
    qtde: number
    
    @Column('float', { nullable: true })
    vlrunit: number

    @Column('int', { nullable: true })
    nopro_abast: number

    @Column('int', { nullable: true })
    app_situacao: number

    @Column('varchar', { nullable: true })
    app_justif_cancelamento: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @AfterInsert()
    async logInsert() {
        if (!TABABAST.syncRepository) return
        await TABABAST.syncRepository.insert({
            table_name: 'TABABAST',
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
        if (!TABABAST.syncRepository) return
        await TABABAST.syncRepository.insert({
            table_name: 'TABABAST',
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
        if(!TABABAST.syncRepository) return
        await TABABAST.syncRepository.insert({
            table_name: 'TABABAST',
            operation: 'DELETE',
            data: JSON.stringify(this),
            status: 'PENDING',
            created_at: new Date(),
            updated_at: new Date(),
        })
    }
}