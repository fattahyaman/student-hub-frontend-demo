import type { NewsItem } from '@app/types/news';

// Shape of the news state stored in context
export type NewsState = {
  items: NewsItem[];
  loading: boolean;
  error: string | null;
};

// Initial state for the news reducer
export const INITIAL_STATE: NewsState = {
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
// All reducer actions with their payloads
export type Action =
  | { kind: typeof Kind.FETCH_START }
  | { kind: typeof Kind.FETCH_SUCCESS; items: NewsItem[] }
  | { kind: typeof Kind.FETCH_ERROR; error: string }
  | { kind: typeof Kind.SET_ITEMS; items: NewsItem[] };
// Reducer function to manage news state transitions
export const reducer = (state: NewsState, action: Action): NewsState => {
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
