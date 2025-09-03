import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABCLI_EMAIL {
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
    nocli?: number

    @Column({ type: 'varchar', nullable: true })
    nomcli?: string

    @Column({ type: 'varchar', nullable: true })
    cgccli?: string

    @Column({ type: 'varchar', nullable: true })
    email?: string

    @Column({ type: 'varchar', nullable: true })
    tipoemail?: string

    @Column({ type: 'int', nullable: true })
    notipfre?: number

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}
