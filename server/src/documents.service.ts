import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { GeminiService } from './gemini.service';
import { createClient } from '@supabase/supabase-js';

@Injectable()
export class DocumentsService {
  private supabase;

  constructor(
    private prisma: PrismaService,
    private geminiService: GeminiService,
  ) {
    this.supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_KEY!,
    );
  }


  async uploadFile(file: Express.Multer.File, userId: string) {
    const fileName = `${Date.now()}-${file.originalname}`;
    
    const { data, error } = await this.supabase.storage
      .from('documents')
      .upload(fileName, file.buffer, { contentType: file.mimetype });

    if (error) throw new Error(error.message);

    const { data: { publicUrl } } = this.supabase.storage
      .from('documents')
      .getPublicUrl(fileName);

    return this.prisma.document.create({
      data: {
        name: file.originalname,
        url: publicUrl,
        type: "Unknown",
        status: "Pending",
        userId: userId, 
      }
    });
  }

  async analyzeDocument(id: string) {
    const doc = await this.prisma.document.findUnique({ where: { id } });
    if (!doc) throw new Error('Document not found');

    const aiResult = await this.geminiService.analyzeDocument(doc.url);

    const finalStatus = aiResult.status === 'Failed' ? 'Failed' : 'Completed';

    return this.prisma.document.update({
      where: { id },
      data: {
        status: finalStatus,
        type: aiResult.type || 'Invoice',
        amount: aiResult.totalAmount,
        aiSummary: aiResult.summary,
        extractedData: aiResult,
      },
    });
  }

  async getAll() {
    return this.prisma.document.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async getOne(id: string) {
    return this.prisma.document.findUnique({ where: { id } });
  }
}
