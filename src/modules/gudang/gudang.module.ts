import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gudang } from './gudang.entity';
import { GudangService } from './gudang.service';
import { GudangResolver } from './gudang.resolver';
import { Product } from '../product/product.entity';
import { User } from '../user/user.entity';
import { ProductModule } from '../product/product.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Gudang, Product, User]),
    ProductModule,
    UserModule,
  ],
  providers: [GudangService, GudangResolver],
  exports: [TypeOrmModule],
})
export class GudangModule {}
