import { createContext } from 'react';
import type { NewsItem } from '@app/types/news';

export interface INewsContext {
  items: NewsItem[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  setItems: (items: NewsItem[]) => void;
}

const InitialNewsContextValue: INewsContext = {
  items: [],
  loading: false,
  error: null,
  refresh: async () => {},
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setItems: (_items: NewsItem[]) => {},
};

export const NewsContext = createContext<INewsContext>(InitialNewsContextValue);
