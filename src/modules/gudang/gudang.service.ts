import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGudangInput } from './dto/create-gudang.input';
import { Gudang } from './gudang.entity';
import { Product } from '../product/product.entity';
import { User } from '../user/user.entity';

@Injectable()
export class GudangService {
  constructor(
    @InjectRepository(Gudang) private readonly repo: Repository<Gudang>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async findAll(): Promise<Gudang[]> {
    const gudang = await this.repo.find({
      relations: ['user', 'product'],
    });
    if (gudang.length === 0) {
      throw new NotFoundException('Data Gudang tidak ditemukan');
    }
    return gudang;
  }

  async create(input: CreateGudangInput): Promise<Gudang> {
    const user = await this.userRepo.findOne({ where: { id: input.userId } });
    if (!user) {
      throw new NotFoundException(`Not Found userID ${input.userId}`);
    }

    const product = await this.productRepo.findOne({
      where: { id: input.productId },
    });
    if (!product) {
      throw new NotFoundException(`Not Found productId ${input.productId}`);
    }

    // 🔍 Cek apakah product ini sudah ada di gudang lain
    const existingGudang = await this.repo.findOne({
      where: { product: { id: input.productId } },
      relations: ['product'],
    });

    if (existingGudang) {
      // ❌ Kalau sudah ada, lempar error
      throw new Error(`Data gudang sudah ada pada product ${input.productId}`);
    }

    // ✅ Jika belum ada, buat gudang baru
    const gudang = this.repo.create({
      nama: input.nama,
      user,
      product,
    });

    return await this.repo.save(gudang);
  }
}
