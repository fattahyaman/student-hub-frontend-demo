import type { DeadlineNotification } from '@app/types/notifications';

export type NotificationsState = {
  items: DeadlineNotification[];
  loading: boolean;
  error: string | null;
};

export const INITIAL_STATE: NotificationsState = {
  items: [],
  loading: false,
  error: null,
};

export const Kind = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
  SET_ITEMS: 'SET_ITEMS',
} as const;

export type Kind = (typeof Kind)[keyof typeof Kind];

export type Action =
  | { kind: typeof Kind.FETCH_START }
  | { kind: typeof Kind.FETCH_SUCCESS; items: DeadlineNotification[] }
  | { kind: typeof Kind.FETCH_ERROR; error: string }
  | { kind: typeof Kind.SET_ITEMS; items: DeadlineNotification[] };

export const reducer = (state: NotificationsState, action: Action): NotificationsState => {
  switch (action.kind) {
    case Kind.FETCH_START:
      return { ...state, loading: true, error: null };

    case Kind.FETCH_SUCCESS:
      return { items: action.items, loading: false, error: null };

    case Kind.FETCH_ERROR:
      return { ...state, loading: false, error: action.error };

    case Kind.SET_ITEMS:
      return { ...state, items: action.items };

    default:
      return state;
  }
};
