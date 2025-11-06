import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { User } from '../user/user.entity';
import { Product } from '../product/product.entity';

@ObjectType()
@Entity()
export class Gudang {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  nama: string;

  // Many Gudang -> One User
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.gudangs)
  user: User;

  // Many Gudang -> One Product
  @Field(() => Product)
  @ManyToOne(() => Product, (product) => product.gudangs)
  product: Product;
}
