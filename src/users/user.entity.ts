
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
} from 'typeorm';

import { Profile } from '../profiles/entities/profile.entity';
import { OneToMany } from 'typeorm';
import { Order } from '../orders/entities/order.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

 
@OneToOne(() => Profile, (profile) => profile.user, {
  cascade: true,
})
profile: Profile;

@OneToMany(() => Order, (order) => order.user)
orders: Order[];

}
