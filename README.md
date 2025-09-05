# Learning Videos App

A responsive web application for managing and watching educational YouTube videos. Built with Next.js, TypeScript, Tailwind CSS, and PostgreSQL.

## Prerequisites

- **Node.js** (v18 or higher)
- **Running Docker** and **Docker Compose**
- **npm** or **yarn**

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd learning-videos-app
   npm install
   ```

2. **Start the application:**
   ```bash
   npm run dev
   ```
   This command will:
   - Start PostgreSQL database in Docker
   - Run database migrations
   - Seed the database with sample data
   - Start the Next.js development server

3. **Open your browser:**
   ```
   http://localhost:3000
   ```

## Manual Setup

If you prefer to run commands separately:

1. **Start the database:**
   ```bash
   npm run dev:db
   ```

2. **Run database migrations:**
   ```bash
   npm run db:migrate
   ```

3. **Seed the database:**
   ```bash
   npm run db:seed
   ```

4. **Start the development server:**
   ```bash
   npx next dev
   ```

## Available Scripts

- `npm run dev` - Start everything (database + app)
- `npm run dev:db` - Start PostgreSQL database only
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Database

The application uses PostgreSQL running in Docker:
- **Host:** localhost:5432
- **Database:** learning_videos
- **Username:** postgres
- **Password:** password

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL, Prisma ORM
- **Icons:** Lucide React
- **Containerization:** Docker Compose

## Features

- Add YouTube videos with name and description
- Responsive video player
- Mobile-optimized card layout
- Desktop table view with pagination
- Video deletion with player sync
- Toast notifications
- Form validation

## Environment Variables

The `.env` file contains:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/learning_videos"
```

## Troubleshooting

**Database connection issues:**
```bash
docker-compose down
docker-compose up -d
npm run db:migrate
```

**Port conflicts:**
- PostgreSQL uses port 5432
- Next.js uses port 3000
- Ensure these ports are available

**Reset database:**
```bash
docker-compose down -v
npm run dev
```