'use client';

import { z } from 'zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export interface ProductFormData {
  name: string;
  price: string;
  stock: string;
  category: string;
  description?: string;
  image?: string;
  variants?: string;
}

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z
    .string()
    .refine((v) => !Number.isNaN(Number(v)) && Number(v) >= 0, 'Enter a valid price'),
  stock: z
    .string()
    .refine((v) => Number.isInteger(Number(v)) && Number(v) >= 0, 'Enter a valid stock'),
  variants: z
    .string()
    .optional()
    .transform((v) => (v && v.length ? v : '1'))
    .refine((v) => Number.isInteger(Number(v)) && Number(v) >= 1, 'Enter a valid variants count'),
  description: z.string().optional().default(''),
  image: z.string().optional().default(''),
});

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: SubmitHandler<ProductFormData>;
  formData: ProductFormData;
  categories: string[];
  imagePreview: string;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditing: boolean;
}

export default function ProductModal({
  isOpen,
  onClose,
  onSubmit,
  formData,
  categories,
  imagePreview,
  onImageChange,
  isEditing,
}: ProductModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(schema),
    defaultValues: formData,
    mode: 'onBlur',
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/20 backdrop-blur-md flex items-start sm:items-center justify-center z-50 p-2 sm:p-0">
      <div className="bg-white/95 backdrop-blur-md w-full sm:max-w-2xl sm:mx-4 mx-0 shadow-2xl border border-white/20 sm:rounded-2xl rounded-none p-4 sm:p-6 max-h-[100vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h3 className="text-xl font-bold text-black">{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-black transition-colors p-2 -mr-2 sm:mr-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-sm font-semibold text-black mb-2">Product Name *</label>
              <input
                type="text"
                {...register('name')}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500"
                placeholder="Enter product name"
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Category *</label>
              <select
                {...register('category')}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-600 mt-1">{errors.category.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-sm font-semibold text-black mb-2">Price *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('price')}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500"
                placeholder="0.00"
              />
              {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Stock *</label>
              <input
                type="number"
                min="0"
                {...register('stock')}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500"
                placeholder="0"
              />
              {errors.stock && <p className="text-xs text-red-600 mt-1">{errors.stock.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-sm font-semibold text-black mb-2">Variants</label>
              <input
                type="number"
                min="1"
                {...register('variants')}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500"
                placeholder="1"
              />
              {errors.variants && <p className="text-xs text-red-600 mt-1">{errors.variants.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-2">Description</label>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500 resize-none"
              placeholder="Enter product description"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-2">Product Image</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={onImageChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <p className="text-xs text-gray-500 mt-1">Upload an image or leave empty for placeholder</p>
              </div>
              {imagePreview && (
                <div>
                  <p className="text-sm font-medium text-black mb-2">Preview:</p>
                  <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-xl border border-gray-200" />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 sm:pt-6 sticky bottom-0 bg-white/80 backdrop-blur sm:bg-transparent sm:backdrop-blur-0 pb-2 sm:pb-0">
            <button type="button" onClick={onClose} className="px-4 sm:px-6 py-3 text-sm font-semibold text-black bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200">Cancel</button>
            <button type="submit" className="px-4 sm:px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl">{isEditing ? 'Update Product' : 'Create Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}


