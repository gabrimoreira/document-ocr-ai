import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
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

  async analyzeDocument(id: string, userId: string) {
    const doc = await this.prisma.document.findFirst({ 
      where: { 
        id,
        userId 
      } 
    });

    if (!doc) throw new NotFoundException('Document not found or access denied');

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

  async getAll(userId: string) {
    return this.prisma.document.findMany({ 
      where: { 
        userId: userId 
      },
      orderBy: { createdAt: 'desc' } 
    });
  }

  async getOne(id: string, userId: string) {
    const doc = await this.prisma.document.findFirst({ 
      where: { 
        id,
        userId 
      } 
    });

    if (!doc) throw new NotFoundException('Document not found');

    return doc;
  }
}