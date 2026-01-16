import { useQuery } from '@tanstack/react-query';
import type { Token, TokenPrice } from '../types/token';

interface UseTokenPricesReturn {
  tokens: Token[];
  loading: boolean;
  error: string;
  refetch: () => void;
}

const API_URL = 'https://interview.switcheo.com/prices.json';

const fetchTokenPrices = async (): Promise<Token[]> => {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: TokenPrice[] = await response.json();
  
  // Lọc và transform data
  const uniqueTokens = data.reduce<Token[]>((acc, item) => {
    if (item.price && !acc.find(t => t.currency === item.currency)) {
      acc.push({
        currency: item.currency,
        price: parseFloat(item.price.toString()),
        date: item.date
      });
    }
    return acc;
  }, []);

  // Sort theo tên
  uniqueTokens.sort((a, b) => a.currency.localeCompare(b.currency));
  
  return uniqueTokens;
};

export const useTokenPrices = (): UseTokenPricesReturn => {
  const { data = [], isLoading, error, refetch } = useQuery({
    queryKey: ['tokenPrices'],
    queryFn: fetchTokenPrices,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    tokens: data,
    loading: isLoading,
    error: error?.message || '',
    refetch,
  };
};
