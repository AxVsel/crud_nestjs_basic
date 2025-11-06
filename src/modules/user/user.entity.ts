import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Product } from '../product/product.entity';
import { Gudang } from '../gudang/gudang.entity';

@ObjectType()
@Entity()
export class User {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field()
  @Column()
  email: string;

  // 1 User -> Banyak Product
  @Field(() => [Product], { nullable: true })
  @OneToMany(() => Product, (product) => product.user)
  products?: Product[];

  // 1 User -> Banyak Gudang
  @Field(() => [Gudang], { nullable: true })
  @OneToMany(() => Gudang, (gudang) => gudang.user)
  gudangs?: Gudang[];
}
