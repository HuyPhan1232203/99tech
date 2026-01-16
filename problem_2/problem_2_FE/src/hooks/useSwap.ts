import { useState, useEffect } from 'react';
import type { Token } from '../types/token';
import { calculateExchangeAmount, formatAmount, isValidAmount } from '../utils/calculation';

interface UseSwapReturn {
  fromToken: Token | null;
  toToken: Token | null;
  fromAmount: string;
  toAmount: string;
  converting: boolean;
  error: string;
  setFromToken: (token: Token | null) => void;
  setToToken: (token: Token | null) => void;
  handleAmountChange: (value: string) => void;
  handleSwap: () => void;
  setMaxAmount: () => void;
}

const MAX_AMOUNT = '1000000';
const DEBOUNCE_DELAY = 300;
const CONVERSION_ANIMATION_DELAY = 200;

export const useSwap = (tokens: Token[]): UseSwapReturn => {
  const [fromToken, setFromToken] = useState<Token | null>(null);
  const [toToken, setToToken] = useState<Token | null>(null);
  const [fromAmount, setFromAmount] = useState<string>('');
  const [toAmount, setToAmount] = useState<string>('');
  const [converting, setConverting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Set default tokens
  useEffect(() => {
    if (tokens.length >= 2 && !fromToken && !toToken) {
      const btc = tokens.find(t => t.currency === 'BTC');
      const eth = tokens.find(t => t.currency === 'ETH');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFromToken(btc || tokens[0]);
      setToToken(eth || tokens[1]);
    }
  }, [tokens, fromToken, toToken]);

  // Calculate exchange amount with debounce
  useEffect(() => {
    if (!fromAmount || !fromToken || !toToken) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToAmount('');
      return;
    }

    const timer = setTimeout(() => {
      setConverting(true);
      const amount = parseFloat(fromAmount);
      
      if (!isNaN(amount) && amount > 0) {
        const result = calculateExchangeAmount(amount, fromToken, toToken);
        setToAmount(formatAmount(result));
      } else {
        setToAmount('');
      }
      
      setTimeout(() => setConverting(false), CONVERSION_ANIMATION_DELAY);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [fromAmount, fromToken, toToken]);

  const handleAmountChange = (value: string): void => {
    if (value === '') {
      setFromAmount('');
      setError('');
      return;
    }

    if (/^\d*\.?\d*$/.test(value)) {
      if (isValidAmount(value)) {
        setFromAmount(value);
        setError('');
      } else {
        setError('Amount is too large or invalid');
      }
    }
  };

  const handleSwap = (): void => {
    const tempToken = fromToken;
    const tempAmount = fromAmount;
    
    setFromToken(toToken);
    setToToken(tempToken);
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  const setMaxAmount = (): void => {
    setFromAmount(MAX_AMOUNT);
  };

  return {
    fromToken,
    toToken,
    fromAmount,
    toAmount,
    converting,
    error,
    setFromToken,
    setToToken,
    handleAmountChange,
    handleSwap,
    setMaxAmount
  };
};
