import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class GeminiService {
  private genAI: GoogleGenerativeAI;

  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  }

  async analyzeDocument(fileUrl: string) {
    const imageBuffer = await this.fetchImage(fileUrl);
    const base64Image = imageBuffer.toString('base64');

    const model = this.genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
    const mimeType = fileUrl.toLowerCase().endsWith('.pdf')
      ? 'application/pdf'
      : 'image/jpeg';

    const prompt = `
      Analyze this document. It serves as an OCR task.
      1. Identify the document type (Invoice, Receipt, Contract).
      2. Extract Vendor Name, Date, Total Amount, and Tax Amount.
      3. Create a short executive summary.
      4. Extract line items.

      Return ONLY a JSON raw string (no markdown code blocks) with this structure:
      {
        "summary": "String",
        "vendor": "String",
        "invoiceNumber": "String",
        "date": "YYYY-MM-DD",
        "dueDate": "YYYY-MM-DD",
        "totalAmount": "String",
        "taxAmount": "String",
        "lineItems": [
          { "description": "String", "qty": "String", "price": "String", "total": "String" }
        ]
      }
    `;

    try {
      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
      ]);

      const response = await result.response;
      const text = response.text();

      const cleanedText = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      return JSON.parse(cleanedText);
    } catch (error) {
      console.error('Erro no Gemini:', error);
      return {
        summary: 'Error processing document',
        vendor: 'Unknown',
        totalAmount: '0.00',
        status: 'Failed',
      };
    }
  }

  private async fetchImage(url: string): Promise<Buffer> {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch image from URL');
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }
}
