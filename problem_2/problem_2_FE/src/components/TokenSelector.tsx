import React, { useState } from 'react';
import { Check, ChevronsUpDown, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import type { Token } from '@/types/token';
import { cn } from '@/lib/utils';

interface TokenSelectorProps {
  label: string;
  selectedToken: Token | null;
  onSelect: (token: Token) => void;
  tokens: Token[];
}

const getTokenIcon = (currency: string): string => {
  return `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${currency}.svg`;
};

export const TokenSelector: React.FC<TokenSelectorProps> = ({
  label,
  selectedToken,
  onSelect,
  tokens
}) => {
  const [open, setOpen] = useState(false);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>): void => {
    const target = e.target as HTMLImageElement;
    target.style.display = 'none';
    const sibling = target.nextElementSibling as HTMLElement;
    if (sibling) {
      sibling.style.display = 'block';
    }
  };

  return (
    <div className="space-y-2 w-full">
      <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
        {label}
      </label>
      
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between p-4 h-auto border-2 border-gray-300 rounded-2xl hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {selectedToken ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <img 
                      src={getTokenIcon(selectedToken.currency)} 
                      alt={selectedToken.currency}
                      className="w-6 h-6"
                      onError={handleImageError}
                    />
                    <DollarSign className="w-6 h-6 text-gray-400" style={{display: 'none'}} />
                  </div>
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900 text-lg">{selectedToken.currency}</div>
                  <div className="text-xs text-gray-500 font-medium">
                    ${selectedToken.price.toLocaleString()}
                  </div>
                </div>
              </div>
            ) : (
              <span className="text-gray-400 font-medium">Select token</span>
            )}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search tokens..." className="h-12" />
            <CommandList>
              <CommandEmpty>No token found.</CommandEmpty>
              <CommandGroup className="max-h-64 overflow-auto">
                {tokens.map((token) => (
                  <CommandItem
                    key={token.currency}
                    value={token.currency}
                    onSelect={() => {
                      onSelect(token);
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 p-3 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-0.5">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <img 
                          src={getTokenIcon(token.currency)} 
                          alt={token.currency}
                          className="w-6 h-6"
                          onError={handleImageError}
                        />
                        <DollarSign className="w-6 h-6 text-gray-400" style={{display: 'none'}} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900">{token.currency}</div>
                      <div className="text-xs text-gray-500">${token.price.toLocaleString()}</div>
                    </div>
                    <Check
                      className={cn(
                        "h-5 w-5",
                        selectedToken?.currency === token.currency
                          ? "opacity-100 text-blue-500"
                          : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
