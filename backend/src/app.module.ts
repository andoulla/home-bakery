import { join } from 'node:path';

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module';
import { ReportsModule } from './reports/reports.module';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        join(__dirname, '../.env'),
        join(__dirname, '../../.env'),
        join(process.cwd(), '.env'),
      ],
    }),
    PrismaModule,
    TodosModule,
    ReportsModule,
  ],
})
export class AppModule {}
