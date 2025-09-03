import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABVIAGEM_ETAPA_DESCR {
    @PrimaryGeneratedColumn()
    id: number

    @Column('varchar', { nullable: true })
    id_user: string

    //api-siserv-auth id
    @Column('varchar', { nullable: true })
    id_sync: string

    @Column('varchar', { nullable: true })
    id_company: string

    @Column({ type: 'varchar' })
    etapa_descr0: string

    @Column({ type: 'varchar' })
    etapa_descr1: string

    @Column({ type: 'varchar' })
    etapa_descr2: string

    @Column({ type: 'varchar' })
    etapa_descr3: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}
