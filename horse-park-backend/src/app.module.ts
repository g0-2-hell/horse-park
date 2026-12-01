import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { HorsesModule } from './horses/horses.module.js';
import { ServicesModule } from './services/services.module.js';
import { NewsModule } from './news/news.module.js';
import { RequestsModule } from './requests/requests.module.js';

@Module({
  imports: [PrismaModule, HorsesModule, ServicesModule, NewsModule, RequestsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
