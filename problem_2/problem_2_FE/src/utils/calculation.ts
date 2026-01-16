import type { Token, ExchangeRateInfo } from '../types/token';

export const calculateExchangeAmount = (
  amount: number,
  fromToken: Token,
  toToken: Token
): number => {
  const rate = fromToken.price / toToken.price;
  return amount * rate;
};

export const getExchangeRate = (
  fromToken: Token,
  toToken: Token,
  decimals: number = 8
): string => {
  const rate = fromToken.price / toToken.price;
  return rate.toFixed(decimals);
};

export const getInverseRate = (
  fromToken: Token,
  toToken: Token,
  decimals: number = 8
): string => {
  const rate = toToken.price / fromToken.price;
  return rate.toFixed(decimals);
};

export const calculateExchangeRateInfo = (
  fromToken: Token,
  toToken: Token,
  amount: number
): ExchangeRateInfo => {
  return {
    directRate: getExchangeRate(fromToken, toToken),
    inverseRate: getInverseRate(fromToken, toToken),
    estimatedValueUSD: amount * fromToken.price
  };
};

export const isValidAmount = (value: string): boolean => {
  if (value === '') return true;
  
  const numValue = parseFloat(value);
  return !isNaN(numValue) && numValue > 0 && numValue <= Number.MAX_SAFE_INTEGER;
};

export const formatAmount = (amount: number, decimals: number = 8): string => {
  return amount.toFixed(decimals);
};

export const formatUSD = (amount: number): string => {
  return amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};
