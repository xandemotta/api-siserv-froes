import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class TABROTAS {
    @PrimaryGeneratedColumn()
    id: number

    @Column('text', { nullable: true })
    data: string

    @Column('int', { nullable: true })
    origin_lat: number

    @Column('int', { nullable: true })
    origin_long: number

    @Column('int', { nullable: true })
    destination_lat: number

    @Column('int', { nullable: true })
    destination_long: number

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date
}
