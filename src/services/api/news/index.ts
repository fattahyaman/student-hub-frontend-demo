import { dummyNews } from '@services/dummyData/news';
import type { NewsItem } from '@app/types/news';

const randomDelay = (min = 200, max = 1500) => Math.floor(Math.random() * (max - min + 1)) + min;

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const getNews = async (): Promise<NewsItem[]> => {
  // simulate network latency with a random delay
  await delay(randomDelay());
  return dummyNews;
};
