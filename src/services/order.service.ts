import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class OrderService {
  async createOrder(userId: number, items: Array<{ productId: number; quantity: number }>) {
    let total = 0;

    // Calcular total
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) throw new Error(`Producto ${item.productId} no encontrado`);
      total += product.price * item.quantity;
    }

    // Crear orden
    const order = await prisma.order.create({
      data: {
        userId,
        total,
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: 0 // Se actualizará después
          }))
        }
      },
      include: { items: { include: { product: true } } }
    });

    return order;
  }

  async getOrdersByUser(userId: number) {
    return prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  async getOrderById(id: number) {
    return prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } } }
    });
  }

  async updateOrderStatus(id: number, status: string) {
    return prisma.order.update({
      where: { id },
      data: { status }
    });
  }
}
