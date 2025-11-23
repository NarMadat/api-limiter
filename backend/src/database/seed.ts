import { DataSource } from 'typeorm';
import { Item } from '../items/entities/item.entity';

async function waitForDatabase(dataSource: DataSource, maxRetries = 30) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await dataSource.initialize();
      console.log('Database connection established');
      return;
    } catch (error) {
      console.log(`Database connection attempt ${i + 1} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (dataSource.isInitialized) {
        await dataSource.destroy();
      }
    }
  }
  throw new Error('Could not connect to database after multiple retries');
}

const dataSource = new DataSource({
  type: 'postgres',
  host: 'postgres',
  port: 5432,
  username: 'testuser',
  password: 'testpass',
  database: 'testdb',
  entities: [Item],
  synchronize: true,
  logging: false,
});

async function seed() {
  try {
    console.log('Waiting for database...');
    await waitForDatabase(dataSource);
    
    const itemRepository = dataSource.getRepository(Item);
    
    const existingCount = await itemRepository.count();
    console.log(`Existing records: ${existingCount}`);
    
    if (existingCount >= 50000) {
      console.log('Database already seeded');
      await dataSource.destroy();
      return;
    }

    console.log('Starting database seeding...');
    
    const batchSize = 1000;
    const totalRecords = 50000;
    
    for (let i = 0; i < totalRecords; i += batchSize) {
      const items = [];
      const currentBatch = Math.min(batchSize, totalRecords - i);
      
      for (let j = 0; j < currentBatch; j++) {
        items.push({
          name: `Item ${i + j + 1}`,
          created_at: new Date(),
        });
      }
      
      await itemRepository.insert(items);
      console.log(`Inserted ${i + currentBatch}/${totalRecords} records`);
    }

    console.log('Seeding completed successfully');
    await dataSource.destroy();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
