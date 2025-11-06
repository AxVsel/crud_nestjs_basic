import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async findAlls(): Promise<User[]> {
    return await this.repo.find();
  }

  async findAll(): Promise<User[]> {
    return await this.repo.find({ relations: ['products'] });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.repo.findOne({
      where: { id },
      relations: ['products'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async create(input: CreateUserInput): Promise<User> {
    const user = this.repo.create(input);
    return await this.repo.save(user);
  }

  async update(id: number, input: UpdateUserInput): Promise<User> {
    const user = await this.repo.preload({ id, ...input });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    return this.repo.save(user);
  }
}
