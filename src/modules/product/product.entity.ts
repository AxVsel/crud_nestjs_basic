import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { User } from '../user/user.entity';
import { Gudang } from '../gudang/gudang.entity';

@ObjectType()
@Entity()
export class Product {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field(() => Float)
  @Column('decimal')
  price: number;

  // Many Products -> One User
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.products)
  user: User;

  // 1 Product -> Banyak Gudang
  @Field(() => [Gudang], { nullable: true })
  @OneToMany(() => Gudang, (gudang) => gudang.product)
  gudangs: Gudang[];
}
