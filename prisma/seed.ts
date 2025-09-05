import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.video.deleteMany()

  // Seed with sample videos
  const videos = [
    {
      name: 'Introduction to React',
      description: 'Learn the basics of React components and JSX',
      youtubeId: 'SqcY0GlETPk'
    },
    {
      name: 'TypeScript Fundamentals',
      description: 'Understanding types, interfaces, and TypeScript basics',
      youtubeId: '30LWjhZzg50'
    }
  ]

  for (const video of videos) {
    await prisma.video.create({
      data: video
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })