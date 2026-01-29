import type { ReactNode } from 'react';
import { useCallback, useEffect, useReducer } from 'react';
import { INITIAL_STATE, reducer, Kind } from './store';
import type { NewsItem } from '@app/types/news';
import { getNews } from '@services/api/news';
import { NewsContext } from './context';

type NewsProviderProps = {
  children?: ReactNode;
};
// Provides global news state + actions (refresh/setItems) to the app via React Context
export const NewsProvider = ({ children }: NewsProviderProps) => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const setItems = useCallback((items: NewsItem[]) => {
    dispatch({ kind: Kind.SET_ITEMS, items });
  }, []);

  // Fetch latest news from API and update state
  const refresh = useCallback(async () => {
    dispatch({ kind: Kind.FETCH_START });

    try {
      const items = await getNews();
      dispatch({ kind: Kind.FETCH_SUCCESS, items });
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      dispatch({
        kind: Kind.FETCH_ERROR,
        error: errorMessage || 'Failed to load news',
      });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
      // Expose state and actions to consumers via context
    <NewsContext.Provider
      value={{
        items: state.items,
        loading: state.loading,
        error: state.error,
        refresh,
        setItems,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};