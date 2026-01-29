import { Col, Row } from 'react-bootstrap';
import News from '@components/News';
import Notifications from '@components/Notifications';

const Dashboard = () => {
  // Displays news content and notifications in a responsive two-column layout
  return (
    <Row className="gx-0 overflow-hidden w-100 h-100">
      <Col xs={12} lg={8} className="h-100 d-flex" style={{ minHeight: 0 }}>
        <News />
      </Col>

      <Col xs={12} lg={4} className="h-100 d-flex flex-column overflow-hidden" style={{ minHeight: 0 }}>
        <Notifications />
      </Col>
    </Row>
  );
};

export default Dashboard;
