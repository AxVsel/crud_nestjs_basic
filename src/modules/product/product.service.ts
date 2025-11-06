import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductInput } from './dto/create-product.input';
import { Create } from './dto/create';
import { UpdateProductInput } from './dto/update-product.input';
import { User } from '../user/user.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async findAll(): Promise<Product[]> {
    return await this.repo.find({ relations: ['user'] });
  }

  async create(input: CreateProductInput): Promise<Product> {
    const user = await this.userRepo.findOne({ where: { id: input.userId } });
    if (!user) {
      throw new NotFoundException(`Not Found userID ${input.userId}`);
    }
    const product = this.repo.create({
      name: input.name,
      price: input.price,
      user,
    });
    return await this.repo.save(product);
  }

  async cp(input: Create): Promise<Product> {
    const product = this.repo.create(input);
    return await this.repo.save(product);
  }

  async update(id: number, input: UpdateProductInput): Promise<Product> {
    const product = await this.repo.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    product.name = input.name ?? product.name;
    product.price = input.price ?? product.price;
    return await this.repo.save(product);
  }
}
