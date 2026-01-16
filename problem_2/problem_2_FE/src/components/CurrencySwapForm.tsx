import React from 'react';
import { Loader2 } from 'lucide-react';
import { TokenSelector } from './TokenSelector';
import { SwapHeader } from './SwapHeader';
import { ErrorAlert } from './ErrorAlert';
import { AmountInput } from './AmountInput';
import { SwapButton } from './SwapButton';
import { ExchangeRateInfo } from './ExchangeRateInfo';
import { AnimatedGridPattern } from './ui/animated-grid-pattern';
import { useTokenPrices } from '../hooks/useTokenPrices';
import { useSwap } from '../hooks/useSwap';
import { calculateExchangeRateInfo } from '../utils/calculation';
import { cn } from '@/lib/utils';

export const CurrencySwapForm: React.FC = () => {
  const { tokens, loading, error: fetchError } = useTokenPrices();
  const {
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
  } = useSwap(tokens);

  if (loading) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "fill-blue-400/20 stroke-blue-400/20"
          )}
        />
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4 z-10" />
        <p className="text-gray-600 font-medium z-10">Loading prices...</p>
      </div>
    );
  }

  const exchangeRateInfo = fromToken && toToken && fromAmount
    ? calculateExchangeRateInfo(fromToken, toToken, parseFloat(fromAmount) || 0)
    : null;

  const isSwapDisabled = !fromAmount || !fromToken || !toToken || parseFloat(fromAmount) <= 0 || !!error;

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">
      {/* Animated Background */}
      <AnimatedGridPattern
        numSquares={50}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        className={cn(
          "[mask-[radial-gradient(800px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          "fill-blue-500/10 stroke-blue-500/10"
        )}
      />

      <div className="w-full max-w-lg relative z-10">
        <SwapHeader />

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 space-y-5 border border-white/20">
          {(error || fetchError) && <ErrorAlert message={error || fetchError} />}

          <div className="space-y-3">
            <TokenSelector
              label="From"
              selectedToken={fromToken}
              onSelect={setFromToken}
              tokens={tokens}
            />
            <AmountInput
              label="Amount"
              value={fromAmount}
              onChange={(e) => handleAmountChange(e.target.value)}
              onMaxClick={setMaxAmount}
              showMax
            />
          </div>

          <SwapButton onClick={handleSwap} disabled={!fromToken || !toToken} />

          <div className="space-y-3">
            <TokenSelector
              label="To"
              selectedToken={toToken}
              onSelect={setToToken}
              tokens={tokens}
            />
            <AmountInput
              label="You Receive"
              value={toAmount}
              readOnly
              loading={converting}
            />
          </div>

          {exchangeRateInfo && fromToken && toToken && (
            <ExchangeRateInfo
              fromToken={fromToken}
              toToken={toToken}
              rateInfo={exchangeRateInfo}
            />
          )}

          <button
            type="button"
            disabled={isSwapDisabled}
            className="w-full py-5 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:from-gray-400 disabled:to-gray-400"
          >
            {converting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Converting...
              </span>
            ) : (
              'Swap Tokens'
            )}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">Phan Nhat Huy</p>
        </div>
      </div>
    </div>
  );
};
