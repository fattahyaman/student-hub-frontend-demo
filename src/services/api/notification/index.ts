import { dummyDeadlines } from '@services/dummyData/notifications';
import type { DeadlineNotification } from '@app/types/notifications';

const randomDelay = (min = 200, max = 1500) => Math.floor(Math.random() * (max - min + 1)) + min;

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const getNotifications = async (): Promise<DeadlineNotification[]> => {
  // simulate network latency with a random delay
  await delay(randomDelay());
  return dummyDeadlines;
};
