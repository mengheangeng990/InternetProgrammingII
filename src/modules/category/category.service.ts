import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  create(data: { name: string }): Promise<Category> {
    const category = this.categoryRepository.create(data);
    return this.categoryRepository.save(category);
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  findOne(id: number): Promise<Category | null> {
    return this.categoryRepository.findOne({ where: { id } });
  }

  update(id: number, data: { name?: string }): Promise<Category | null> {
    return this.categoryRepository
      .createQueryBuilder()
      .update(Category)
      .set(data)
      .where('id = :id', { id })
      .returning('*')
      .execute()
      .then(() => this.findOne(id));
  }

  delete(id: number): Promise<any> {
    return this.categoryRepository.delete(id);
  }
}
