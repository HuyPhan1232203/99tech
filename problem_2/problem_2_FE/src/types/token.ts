export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

export interface Token {
  currency: string;
  price: number;
  date: string;
}

export interface TokenSelectorProps {
  label: string;
  selectedToken: Token | null;
  onSelect: (token: Token) => void;
  show: boolean;
  onToggle: (show: boolean) => void;
  search: string;
  onSearchChange: (search: string) => void;
  filteredTokens: Token[];
}

export interface ExchangeRateInfo {
  directRate: string;
  inverseRate: string;
  estimatedValueUSD: number;
}
