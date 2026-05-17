import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type Role = 'farmer' | 'consumer' | 'admin';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column()
  role!: Role;

  @Column({ default: "ACTIVE" })
status!: string;

@Column({ type: 'float', nullable: true })
latitude!: number | null;

@Column({ type: 'float', nullable: true })
longitude!: number | null;
}