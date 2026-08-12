import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const english = await prisma.language.upsert({
    where: { code: 'en' },
    update: {},
    create: { code: 'en', name: 'English' },
  })

  const spanish = await prisma.language.upsert({
    where: { code: 'es' },
    update: {},
    create: { code: 'es', name: 'Spanish' },
  })

  const lesson = await prisma.lesson.upsert({
    where: { title: 'Basic Greetings (English → Spanish)' },
    update: {},
    create: {
      title: 'Basic Greetings (English → Spanish)',
      description: 'Common greetings and polite phrases',
      languageId: spanish.id,
      items: {
        create: [
          { front: 'Hello', back: 'Hola' },
          { front: 'Good morning', back: 'Buenos días' },
          { front: 'Thank you', back: 'Gracias' },
        ],
      },
    },
  })

  // demo user for local testing (used by PracticeClient)
  const demo = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: { email: 'demo@example.com', name: 'Demo User' },
  })

  console.log({ english, spanish, lesson, demo })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
