import { 
  Controller, 
  Post, 
  Get, 
  Param, 
  UploadedFile, 
  UseInterceptors, 
  UseGuards,
  Req       
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';
import { SupabaseGuard } from './auth/supabase.guard'; 

@Controller('documents')
@UseGuards(SupabaseGuard) 
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any
  ) {
    const userId = req.user.id;
    return this.documentsService.uploadFile(file, userId);
  }

  @Post(':id/analyze')
  async analyze(
    @Param('id') id: string,
    @Req() req: any
  ) {
    const userId = req.user.id;
    return this.documentsService.analyzeDocument(id, userId);
  }

  @Get()
  async findAll(@Req() req: any) {
    const userId = req.user.id;
    return this.documentsService.getAll(userId);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Req() req: any
  ) {
    const userId = req.user.id;
    return this.documentsService.getOne(id, userId);
  }
}