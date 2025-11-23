import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemsService {
  private cache = new Map<string, any>();
  private cacheExpiry = new Map<string, number>();
  private readonly CACHE_TTL = 60000;

  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async findAll(limit: number = 20, offset: number = 0) {
    const cacheKey = `items_${limit}_${offset}`;
    const now = Date.now();
    
    if (this.cache.has(cacheKey) && this.cacheExpiry.get(cacheKey) > now) {
      return this.cache.get(cacheKey);
    }

    const items = await this.itemsRepository
      .createQueryBuilder('item')
      .select(['item.id', 'item.name', 'item.created_at'])
      .orderBy('item.id', 'ASC')
      .take(limit)
      .skip(offset)
      .getMany();

    const result = {
      items,
      total: items.length,
      limit,
      offset,
    };

    this.cache.set(cacheKey, result);
    this.cacheExpiry.set(cacheKey, now + this.CACHE_TTL);

    return result;
  }
}
