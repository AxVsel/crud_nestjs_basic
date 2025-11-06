import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class Create {
  @Field()
  name: string;

  @Field()
  price: number;
}
