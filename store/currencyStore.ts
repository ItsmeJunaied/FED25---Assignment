import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; 
  icon: string;
}

export interface CurrencyStore {
  selectedCurrency: string;
  currencies: Currency[];
  setCurrency: (currencyCode: string) => void;
  getCurrentCurrency: () => Currency;
  convertPrice: (usdPrice: number) => number;
  formatPrice: (price: number) => string;
}

const currencies: Currency[] = [
  {
    code: 'USD',
    name: 'USD',
    symbol: '$',
    rate: 1,
    icon: '/US.png'
  },
  {
    code: 'BDT',
    name: 'BDT',
    symbol: '৳',
    rate: 110, 
    icon: '/bangladesh.png'
  }
];

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      selectedCurrency: 'USD',
      currencies,
      
      setCurrency: (currencyCode: string) => {
        set({ selectedCurrency: currencyCode });
      },
      
      getCurrentCurrency: () => {
        const { selectedCurrency, currencies } = get();
        return currencies.find(c => c.code === selectedCurrency) || currencies[0];
      },
      
      convertPrice: (usdPrice: number) => {
        const { getCurrentCurrency } = get();
        const currentCurrency = getCurrentCurrency();
        return usdPrice * currentCurrency.rate;
      },
      
      formatPrice: (price: number) => {
        const { getCurrentCurrency } = get();
        const currentCurrency = getCurrentCurrency();
        return `${currentCurrency.symbol}${price.toFixed(2)}`;
      }
    }),
    {
      name: 'currency-storage',
    }
  )
);
