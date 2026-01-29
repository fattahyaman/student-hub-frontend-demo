import { useContext } from 'react';
import { Card, Col, Row, Spinner } from 'react-bootstrap';
import { NewsContext } from '@context/news/context.ts';
import styles from './styles.module.scss';

export const News = () => {
  // Access news data and state from context
  const { items, loading, error } = useContext(NewsContext);

  return (
    <div className="px-4 py-4 g-3 d-flex flex-column w-100 h-100">
      <div className="d-flex align-items-center justify-content-between">
        <h5 className="section-title">Latest News</h5>
        {!!items.length && <span className="text-muted small">{items.length} updates</span>}
      </div>

      {loading ? (
        <div className="flex-grow-1 d-flex justify-content-center align-items-center h-100">
          <Spinner animation="border" />
        </div>
      ) : (
        <>
          {error && <div className="text-danger">{error}</div>}
          {!items.length && <div className="text-muted">No news available.</div>}
          <Row className="g-3 overflow-y-auto">
            {items.map((n) => (
              <Col key={n.id} xs={12} sm={6} lg={6}>
                <Card className={`${styles.newsCard} h-100`}>
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
                      <Card.Title className="fs-6">{n.title}</Card.Title>
                      <span>{new Date(n.date).toLocaleDateString()}</span>
                    </div>
                    <Card.Text className="fs-08">{n.summary}</Card.Text>
                    <div className="mt-auto pt-2">
                      <button className="btn-primary-custom">More details</button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </div>
  );
};
export default News;
