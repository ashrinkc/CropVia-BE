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
}