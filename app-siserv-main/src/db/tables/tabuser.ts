import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABUSER {
    //local id
    @PrimaryGeneratedColumn()
    id: number

    //api-siserv-auth id
    @Column('varchar')
    id_user: string

    @Column('varchar', { nullable: true })
    name: string

    @Column('varchar', { nullable: true })
    cpf: string

    @Column('varchar', { nullable: true })
    user_type: string

    @Column('boolean', { nullable: true })
    third_party: boolean

    @Column('varchar', { nullable: true })
    access_token: string

    @Column('date', { nullable: true })
    last_login: Date

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}
