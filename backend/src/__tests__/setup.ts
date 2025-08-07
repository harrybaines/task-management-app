import { prisma } from '@/lib/prisma';

beforeEach(async () => {
  // Clean database before each test
  await prisma.task.deleteMany();
});

afterAll(async () => {
  // Clean up and disconnect after all tests
  await prisma.task.deleteMany();
  await prisma.$disconnect();
});