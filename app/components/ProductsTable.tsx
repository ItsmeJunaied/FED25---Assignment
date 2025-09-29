'use client';

import { useState, useEffect } from 'react';
import ProductModal, { ProductFormData } from './ProductModal';
import ProductsFilters from './products/ProductsFilters';
import ProductsTableView from './products/ProductsTableView';

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  variants?: number;
}

export default function ProductsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    image: '',
    variants: ''
  });
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [success, setSuccess] = useState(false);
  
  const itemsPerPage = 5;

  const productImage = (name: string): string => {
    const key = name.toLowerCase();
    if (key.includes('macbook')) return '/image/order/Macbook_pro.jpg';
    if (key.includes('apple watch')) return '/image/order/Apple_Watch_Ultra.jpg';
    if (key.includes('ipad pro')) return '/image/order/iPad_Pro_3rd_Gen.jpg';
    if (key.includes('iphone 15')) return '/image/order/iPhone_15_Pro_Max.jpg';
    if (key.includes('airpods')) return '/image/order/Airpods_Pro_2nd_Gen.jpg';
    if (key.includes('watch')) return '/image/order/Apple_Watch_Ultra.jpg';
    if (key.includes('laptop') || key.includes('mac')) return '/image/order/Macbook_pro.jpg';
    if (key.includes('phone') || key.includes('iphone')) return '/image/order/iPhone_15_Pro_Max.jpg';
    if (key.includes('ipad') || key.includes('tablet')) return '/image/order/iPad_Pro_3rd_Gen.jpg';
    return productImageFallback(name);
  };

  const productImageFallback = (_name: string): string => '/image/order/default.png';

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: itemsPerPage.toString(),
        search: searchTerm,
        category: selectedCategory,
        sortBy,
        sortOrder
      });
      
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      
      const response = await fetch(`/api/products?${params}`);
      const result = await response.json();
      
      if (result.success) {
        setProducts(result.data);
        setTotalPages(result.totalPages);
        setTotalItems(result.total);
        setCategories(result.categories || []);
      } else {
        setError(result.error || 'Failed to fetch products');
      }
    } catch (err) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, searchTerm, selectedCategory, minPrice, maxPrice, sortBy, sortOrder]);

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      stock: '',
      category: '',
      description: '',
      image: '',
      variants: ''
    });
    setEditingProduct(null);
    setSelectedImage(null);
    setImagePreview('');
  };

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        description: product.description,
        image: product.image,
        variants: (product.variants ?? 1).toString()
      });
      setImagePreview(product.image);
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = async (values: ProductFormData) => {
    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const payload = {
        ...values,
        image: imagePreview || values.image || '/image/order/default.png'
      };

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        closeModal();
        showSuccess();
        fetchProducts();
      } else {
        setError(result.error || 'Failed to save product');
      }
    } catch (_err) {
      setError('Failed to save product');
    }
  };

  const handleDelete = async (productId: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });
      
      const result = await response.json();
      
      if (result.success) {
        fetchProducts();
      } else {
        setError(result.error || 'Failed to delete product');
      }
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('id');
    setSortOrder('desc');
    setCurrentPage(1);
  };

  const showSuccess = () => {
    setSuccess(true);
    window.setTimeout(() => setSuccess(false), 3000);
  };

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'bg-red-100 text-red-800';
    if (stock < 10) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  const getStockText = (stock: number) => {
    if (stock === 0) return 'Out of Stock';
    if (stock < 10) return 'Low Stock';
    return 'In Stock';
  };



  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-red-100">
        <div className="p-6">
          <div className="text-center">
            <div className="text-red-600 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Failed to Load Products</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
          {success && (
            <div className="px-3 py-1.5 rounded-lg bg-green-100 text-green-800 text-sm font-medium">Product created successfully</div>
          )}
        </div>
        
        <ProductsFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onClear={clearFilters}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={(f, o) => { setSortBy(f); setSortOrder(o); }}
          onAdd={() => openModal()}
        />

        <ProductsTableView
          products={products}
          getStockColor={getStockColor}
          getStockText={getStockText}
          productImage={productImage}
        />

        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
          </div>
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  page === currentPage
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Product Modal */}
        <ProductModal
          isOpen={showModal}
          onClose={closeModal}
          onSubmit={handleSubmit}
          formData={formData}
          categories={categories}
          imagePreview={imagePreview}
          onImageChange={handleImageChange}
          isEditing={Boolean(editingProduct)}
        />
      </div>
    </div>
  );
}
