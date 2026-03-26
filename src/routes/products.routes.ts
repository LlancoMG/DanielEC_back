import { Router, Response } from 'express';
import { ProductService } from '../services/product.service';
import { verifyToken, AuthRequest } from '../middlewares/auth';

const router = Router();
const productService = new ProductService();

// Obtener todos los productos
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const skip = parseInt(req.query.skip as string) || 0;
    const take = parseInt(req.query.take as string) || 10;
    const products = await productService.getAllProducts(skip, take);
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener producto por ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(parseInt(id));
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener productos por categoría
router.get('/category/:category', async (req: AuthRequest, res: Response) => {
  try {
    const { category } = req.params;
    const products = await productService.getProductsByCategory(category);
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Crear producto (solo admin) - protegido
router.post('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, price, category, image } = req.body;
    if (!name || !description || !price || !category) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }
    const product = await productService.createProduct({
      name,
      description,
      price,
      category,
      image
    });
    res.status(201).json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Actualizar producto (solo admin)
router.put('/:id', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productService.updateProduct(parseInt(id), req.body);
    res.json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar producto (solo admin)
router.delete('/:id', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await productService.deleteProduct(parseInt(id));
    res.json({ message: 'Producto eliminado' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
