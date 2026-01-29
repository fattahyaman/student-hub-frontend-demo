import { useMemo, useRef } from 'react';
import { Card, Spinner } from 'react-bootstrap';
import useNotifications from '@hooks/useNotifications';
import { daysLeft, getStatus } from '@utils/durationHelpers';
import styles from './styles.module.scss';

const Notifications = () => {
  // Displays deadline-based notifications with dynamic status and styling
  const { items, loading, error } = useNotifications();
  const listRef = useRef<HTMLDivElement | null>(null);
  // Calculates remaining days and derives status
  const itemsForDisplay = useMemo(
    () =>
      items.map((n) => {
        const days = daysLeft(n.dueDate);
        return {
          ...n,
          days,
          status: getStatus(days),
        };
      }),
    [items],
  );

  return (
    <div className="px-4 py-4 d-flex flex-column gap-3 h-100 w-100">
      <div className="d-flex align-items-center justify-content-between">
        <h5 className="section-title mb-0">Notifications</h5>
      </div>

      {loading ? (
        <div className="flex-grow-1 d-flex justify-content-center align-items-center h-100">
          <Spinner animation="border" />
        </div>
      ) : (
        <div className={styles.tickerViewport} ref={listRef}>
          {error && <div className="text-danger">{error}</div>}
          {!items.length && <div className="text-muted">No news available.</div>}
          <div className={styles.tickerTrack}>
               {/* Duplicate items for seamless looping animation */}
            {[...itemsForDisplay, ...itemsForDisplay].map((n, idx) => (
              <Card key={`${n.id}-${idx}`} className={`${styles.deadlineCard} ${styles[n.status]}`}>
                <Card.Body className="py-3">
                  <div className={styles.topRow}>
                    <div className={styles.uni}>{n.university}</div>
                    <div className={styles.daysLeft}>
                      {n.days < 0 ? 'Expired' : `${n.days} days left`}
                    </div>
                  </div>

                  {n.program && <div className={styles.program}>{n.program}</div>}

                  <div className={styles.dateRow}>
                    <span className="text-muted fs-08">Last date:</span>
                    <span className={styles.dueDate}>
                      {new Date(n.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Notifications;
