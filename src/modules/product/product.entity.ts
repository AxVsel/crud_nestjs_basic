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
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Field(() => Float)
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.products)
  user: User;

  @Field(() => [Gudang], { nullable: true })
  @OneToMany(() => Gudang, (gudang) => gudang.product)
  gudangs: Gudang[];
}
