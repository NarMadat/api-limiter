import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import { Item } from './items/entities/item.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',
      port: 5432,
      username: 'testuser',
      password: 'testpass',
      database: 'testdb',
      entities: [Item],
      synchronize: true,
      logging: false,
    }),
    ItemsModule,
  ],
})
export class AppModule {}