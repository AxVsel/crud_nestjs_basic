import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateGudangInput {
  @Field()
  nama: string;

  @Field(() => Int)
  userId: number;

  @Field(() => Int)
  productId: number;
}
