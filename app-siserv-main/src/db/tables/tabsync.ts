import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABSYNC {
    @PrimaryGeneratedColumn()
    id: number

    @Column('varchar')
    table_name: string

    @Column('varchar')
    operation: string

    @Column('text')
    data: string

    @Column('varchar')
    status: string

    @Column('text', { nullable: true })
    message: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}
