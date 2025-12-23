import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; 
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { PrismaService } from './prisma.service';
import { GeminiService } from './gemini.service';

@Module({
  imports: [
    ConfigModule.forRoot(), 
  ],
  controllers: [
    DocumentsController
  ],
  providers: [
    DocumentsService,
    PrismaService,
    GeminiService
  ],
})
export class AppModule {}