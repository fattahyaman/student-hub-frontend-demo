import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { INITIAL_STATE, reducer, Kind } from './store';
import type { DeadlineNotification } from '@app/types/notifications';
import { getNotifications } from '@services/api/notification';
import { NotificationsContext } from './context';

type NotificationsProviderProps = {
  children: ReactNode;
};

export const NotificationsProvider = ({ children }: NotificationsProviderProps) => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const setItems = useCallback((items: DeadlineNotification[]) => {
    dispatch({ kind: Kind.SET_ITEMS, items });
  }, []);

  const refresh = useCallback(async () => {
    dispatch({ kind: Kind.FETCH_START });

    try {
      const items = await getNotifications();
      dispatch({ kind: Kind.FETCH_SUCCESS, items });
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      dispatch({
        kind: Kind.FETCH_ERROR,
        error: errorMessage || 'Failed to load notifications',
      });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({
      items: state.items,
      loading: state.loading,
      error: state.error,
      refresh,
      setItems,
    }),
    [state.items, state.loading, state.error, refresh, setItems],
  );

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
};
