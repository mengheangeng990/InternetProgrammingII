import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  create(data: {
    name: string;
    price: number;
    categoryId: number;
  }): Promise<Product> {
    const product = this.productRepository.create(data);
    return this.productRepository.save(product);
  }

  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  findOne(id: number): Promise<Product | null> {
    return this.productRepository.findOne({ where: { id } });
  }

  findByCategory(categoryId: number): Promise<Product[]> {
    return this.productRepository.find({ where: { categoryId } });
  }

  update(
    id: number,
    data: { name?: string; price?: number; categoryId?: number },
  ): Promise<Product | null> {
    return this.productRepository
      .createQueryBuilder()
      .update(Product)
      .set(data)
      .where('id = :id', { id })
      .returning('*')
      .execute()
      .then(() => this.findOne(id));
  }

  delete(id: number): Promise<any> {
    return this.productRepository.delete(id);
  }
}
