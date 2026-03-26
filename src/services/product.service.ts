import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ProductService {
  async getAllProducts(skip: number = 0, take: number = 10) {
    return prisma.product.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' }
    });
  }

  async getProductById(id: number) {
    return prisma.product.findUnique({
      where: { id },
      include: { reviews: { include: { user: { select: { name: true, email: false } } } } }
    });
  }

  async getProductsByCategory(category: string) {
    return prisma.product.findMany({
      where: { category }
    });
  }

  async createProduct(data: {
    name: string;
    description: string;
    price: number;
    category: string;
    image?: string;
  }) {
    return prisma.product.create({ data });
  }

  async updateProduct(id: number, data: Partial<any>) {
    return prisma.product.update({
      where: { id },
      data
    });
  }

  async deleteProduct(id: number) {
    return prisma.product.delete({ where: { id } });
  }
}
