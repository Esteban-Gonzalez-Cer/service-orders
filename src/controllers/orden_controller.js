import Product from '../models/orden_model.js'

export const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll()
    return res.json(products)
  } catch (error) {
    console.error("=== ERROR DE CONFIGURACIÓN ===");
    console.error("Mensaje:", error.message);
    console.error("SQL Ejecutado:", error.sql);
    console.error("==============================");

    return res.status(500).json({ error: error.message });
  }
}

export const getProductById = async (req, res) => {
  const product = await Product.findByPk(req.params.id)
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' })
  res.json(product)
}

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body)
  res.status(201).json(product)
}

export const updateProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id)
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' })
  await product.update(req.body)
  res.json(product)
}

export const deleteProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id)
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' })
  await product.destroy()
  res.json({ message: 'Producto eliminado' })
}