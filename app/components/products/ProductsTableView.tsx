'use client';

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

interface ProductsTableViewProps {
  products: Product[];
  getStockColor: (stock: number) => string;
  getStockText: (stock: number) => string;
  productImage: (name: string) => string;
}

export default function ProductsTableView({ products, getStockColor, getStockText, productImage }: ProductsTableViewProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-12 w-12 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img className="h-12 w-12 object-cover" src={product.image || productImage(product.name)} alt={product.name} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">{product.name}</div>
                    <p className="text-xs text-gray-500 truncate">{`${product.variants ?? 1} variant${(product.variants ?? 1) > 1 ? 's' : ''}`}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap"><div className="text-sm text-gray-900">{product.category}</div></td>
              <td className="px-6 py-4 whitespace-nowrap"><div className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</div></td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStockColor(product.stock)}`}>{getStockText(product.stock)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


