import React, { useState, useEffect } from 'react';
import { storeService } from '@/services';
import type { Product } from '@/models';
import { Button, Card, Table, Modal, Input, Badge } from '@/components';
import './StorePage.css';

export const StorePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    imageUrl: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await storeService.getMyProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      if (editingProduct) {
        await storeService.updateProduct(editingProduct.id, payload);
      } else {
        await storeService.createProduct(payload);
      }

      setIsModalOpen(false);
      resetForm();
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await storeService.deleteProduct(id);
      loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      stock: product.stock.toString(),
      category: product.category,
      imageUrl: product.imageUrl || ''
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      category: '',
      imageUrl: ''
    });
  };

  const columns = [
    { header: 'Product', accessor: 'name' as keyof Product },
    { header: 'Category', accessor: 'category' as keyof Product },
    { 
      header: 'Price', 
      accessor: ((p: Product) => `$${p.price.toFixed(2)}`) as any
    },
    { header: 'Stock', accessor: 'stock' as keyof Product },
    { 
      header: 'Status', 
      accessor: ((p: Product) => (
        <Badge variant={p.available ? 'success' : 'error'}>
          {p.available ? 'Available' : 'Unavailable'}
        </Badge>
      )) as any
    },
    { 
      header: 'Actions', 
      accessor: ((p: Product) => (
        <div className="table-actions">
          <Button variant="secondary" onClick={() => handleEdit(p)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => handleDelete(p.id)}>
            Delete
          </Button>
        </div>
      )) as any
    }
  ];

  return (
    <div className="store-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">My Products</h1>
            <p className="page-subtitle">Manage your store inventory</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            Add New Product
          </Button>
        </div>

        <Card>
          <Table
            data={products}
            columns={columns}
            loading={loading}
            emptyMessage="No products found. Add your first product."
          />
        </Card>

        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingProduct ? 'Edit Product' : 'Add New Product'}
        >
          <form onSubmit={handleSubmit}>
            <Input
              label="Product Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />

            <div className="form-row">
              <Input
                label="Price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />

              <Input
                label="Stock"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
              />
            </div>

            <Input
              label="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            />

            <Input
              label="Image URL (optional)"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />

            <div className="modal-actions">
              <Button type="button" variant="secondary" onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button type="submit">
                {editingProduct ? 'Update Product' : 'Create Product'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};
