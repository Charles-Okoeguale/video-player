# Learning Videos App

A Next.js application for managing and watching educational YouTube videos with PostgreSQL database integration.

## Features

- 📺 YouTube video player integration
- 📝 Add/delete videos with metadata
- 🗄️ PostgreSQL database storage
- 🐳 Docker containerized database
- 🎯 Automatic database seeding

## Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- npm or yarn

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd learning-videos-app
   npm install
   ```

2. **Start the application:**
   ```bash
   npm run dev
   ```
   
   This command will:
   - Start PostgreSQL in Docker
   - Run database migrations
   - Seed the database with sample videos
   - Start the Next.js development server

3. **Open your browser:**
   ```
   http://localhost:3000
   ```

## Available Scripts

- `npm run dev` - Start development server with database
- `npm run dev:db` - Start only the PostgreSQL container
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run build` - Build for production
- `npm run start` - Start production server

## Database Schema

```sql
model Video {
  id          String   @id @default(cuid())
  name        String
  description String
  youtubeId   String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## API Endpoints

- `GET /api/videos` - Get all videos
- `POST /api/videos` - Create a new video
- `GET /api/videos/[id]` - Get a specific video
- `DELETE /api/videos/[id]` - Delete a video

## Environment Variables

The application uses these environment variables (automatically configured):

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/learning_videos"
```

## Docker Services

- **PostgreSQL 15**: Database server on port 5432
- **Persistent Volume**: Data persists between container restarts

## Troubleshooting

**Database connection issues:**
```bash
# Restart the database
docker-compose down
docker-compose up -d

# Reset database
npm run db:migrate
npm run db:seed
```

**Port conflicts:**
- PostgreSQL uses port 5432
- Next.js uses port 3000
- Make sure these ports are available

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL 15
- **Infrastructure**: Docker Compose