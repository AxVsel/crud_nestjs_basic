import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { ProductModule } from './modules/product/product.module';
import { GudangModule } from './modules/gudang/gudang.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 3119,
      username: 'postgres',
      password: 'root',
      database: 'nest_crud_manytomany',
      autoLoadEntities: true,
      synchronize: false,
    }),
    UserModule,
    ProductModule,
    GudangModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
