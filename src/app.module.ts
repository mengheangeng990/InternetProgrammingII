import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { TaskModule } from './modules/task/task.module';
import { ReceiptsModule } from './receipts/receipts.module';
import { NotificationsModule } from './notifications/notifications.module';
import { OrdersModule } from './orders/orders.module';
import { CoreModule } from './core/core.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductModule } from './modules/product/product.module';
import { GraphqlModule } from './graphql/graphql.module';
import { GraphqlCodeFirstModule } from './graphql/graphql-codefirst.module';
import { User } from './modules/user/user.entity';
import { Task } from './modules/task/task.entity';
import { Receipt } from './database/entities/receipts.entity';
import { Category } from './modules/category/category.entity';
import { Product } from './modules/product/product.entity';

@Module({
  imports: [
    // ✅ PART A: Schema-First GraphQL
    // Uncomment the typePaths config below and comment out autoSchemaFile
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: [join(process.cwd(), 'src/graphql/schema/*.graphql')],
      // autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'), // Use for code-first
      playground: true,
    }),

    // ✅ PART B: Code-First GraphQL
    // Uncomment autoSchemaFile below and comment out typePaths above
    // GraphQLModule.forRoot<ApolloDriverConfig>({
    //   driver: ApolloDriver,
    //   autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
    //   playground: true,
    // }),

    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'todo.sqlite',
      entities: [User, Task, Receipt, Category, Product],
      synchronize: true, // use only in development!
    }),
    

    CoreModule,
    UserModule,
    TaskModule,
    NotificationsModule,
    OrdersModule,
    ReceiptsModule,
    CategoryModule,
    ProductModule,
    GraphqlModule, // Use for schema-first
    // GraphqlCodeFirstModule, // Use for code-first
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
