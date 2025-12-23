import { Controller, Post, Get, Param, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file: Express.Multer.File) {
    return this.documentsService.uploadFile(file);
  }

  @Post(':id/analyze')
  async analyze(@Param('id') id: string) {
    return this.documentsService.analyzeDocument(id);
  }

  @Get()
  async findAll() {
    return this.documentsService.getAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.documentsService.getOne(id);
  }
}