import { createContext } from 'react';
import type { DeadlineNotification } from '@app/types/notifications.ts';

export interface INotificationsContext {
  items: DeadlineNotification[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  setItems: (items: DeadlineNotification[]) => void;
}

const InitialNotificationsContextValue: INotificationsContext = {
  items: [],
  loading: false,
  error: null,
  refresh: async () => {},
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setItems: (_items: DeadlineNotification[]) => {},
};

export const NotificationsContext = createContext<INotificationsContext>(
  InitialNotificationsContextValue,
);
