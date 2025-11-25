import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { User } from '../user/user.entity';
import { Product } from '../product/product.entity';

@ObjectType()
@Entity()
export class Gudang {
  @Field(() => Int)
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  nama: string;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.gudangs)
  user: User;

  @Field(() => Product)
  @ManyToOne(() => Product, (product) => product.gudangs)
  product: Product;
}
