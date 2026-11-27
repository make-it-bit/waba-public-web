import { create } from 'zustand';

export type Currency = 'EUR';

interface CurrencyState {
  currency: Currency;
}

export const useCurrencyStore = create<CurrencyState>(() => ({
  currency: 'EUR',
}));