import React from 'react';
import { TrendingUp } from 'lucide-react';
import type { Token, ExchangeRateInfo as ExchangeRateData } from '../types/token';
import { formatUSD } from '../utils/calculation';

interface ExchangeRateInfoProps {
  fromToken: Token;
  toToken: Token;
  rateInfo: ExchangeRateData;
}

export const ExchangeRateInfo: React.FC<ExchangeRateInfoProps> = ({
  fromToken,
  toToken,
  rateInfo
}) => (
  <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-5 space-y-3 border border-blue-100">
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-600">Exchange Rate</span>
      <div className="flex items-center gap-1">
        <TrendingUp className="w-4 h-4 text-blue-600" />
        <span className="font-bold text-gray-900 text-sm">
          1 {fromToken.currency} = {rateInfo.directRate} {toToken.currency}
        </span>
      </div>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-600">Inverse Rate</span>
      <span className="font-bold text-gray-900 text-sm">
        1 {toToken.currency} = {rateInfo.inverseRate} {fromToken.currency}
      </span>
    </div>
    <div className="pt-3 border-t border-blue-200">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">Estimated Value (USD)</span>
        <span className="font-bold text-lg text-gray-900">
          ${formatUSD(rateInfo.estimatedValueUSD)}
        </span>
      </div>
    </div>
  </div>
);
