import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { GudangService } from './gudang.service';
import { Gudang } from './gudang.entity';
import { CreateGudangInput } from './dto/create-gudang.input';

@Resolver(() => Gudang)
export class GudangResolver {
  constructor(private readonly gudangService: GudangService) {}

  @Query(() => [Gudang], { name: 'getGudang' })
  findAll() {
    return this.gudangService.findAll();
  }

  @Mutation(() => Gudang)
  createGudang(@Args('input') input: CreateGudangInput) {
    return this.gudangService.create(input);
  }
}
