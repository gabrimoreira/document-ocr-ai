# Document OCR AI

An intelligent document management platform that leverages **Google Gemini AI** to extract structured data (amounts, dates, summaries) from invoices and receipts automatically.

## 🚀 Tech Stack

* **Frontend:** Next.js 15 (App Router), TypeScript, TailwindCSS, Shadcn/UI.
* **Backend:** NestJS, Prisma ORM.
* **Database & Auth:** Supabase (PostgreSQL, GoTrue).
* **Storage:** Supabase Storage.
* **AI Engine:** Google Gemini 1.5 Flash.

## Key Features

* **AI-Powered Extraction:** Automatically detects document type, total amount, and generates a summary.
* **Secure Multi-tenancy:** Data isolation ensures users only access their own documents.
* **Authentication:** Full auth flow protected by Next.js Middleware and Supabase Auth.
* **Real-time Feedback:** Status tracking (Pending, Processing, Completed/Failed).

## Getting Started

### Prerequisites
* Node.js (v18+)
* Supabase Account
* Google AI Studio Key (Gemini)

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/document-ocr-ai.git](https://github.com/your-username/document-ocr-ai.git)
cd document-ocr-ai


cd server
npm install

### 2. Backend Setup (`/server`)

```bash
cd server
npm install

# Create .env file based on the example below
# Run Prisma migrations
npx prisma generate
npx prisma migrate dev

# Start server
npm run start:dev

```

### 3. Frontend Setup (`/client`)

```bash
cd client
npm install

# Create .env.local file based on the example below
# Start frontend
npm run dev

```

## Environment Variables

Create these files in their respective folders:

**Server (`/server/.env`)**

```env
DATABASE_URL="postgresql://..."
SUPABASE_URL="[https://your-project.supabase.co](https://your-project.supabase.co)"
SUPABASE_KEY="your-service-role-key" # Needs Service Role for Storage
GEMINI_API_KEY="your-gemini-key"

```

**Client (`/client/.env.local`)**

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_SUPABASE_URL="[https://your-project.supabase.co](https://your-project.supabase.co)"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"

```


