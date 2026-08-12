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

  const lesson = await prisma.lesson.create({
    data: {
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

  console.log({ english, spanish, lesson })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
