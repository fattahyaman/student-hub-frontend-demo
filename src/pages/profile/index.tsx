import { Col, Row } from 'react-bootstrap';
import ProfileDetails from '@components/ProfileDetails';

const Profile = () => {
  return (
    <>
      <Row className="gx-3 flex-fill row h-100">
        <Col lg={12} className="h-100">
          <div className="px-4 pt-4">
            <h4 className="mb-1">Profile</h4>
            <p className="text-muted mb-0">View and edit your personal profile information.</p>
          </div>
          <ProfileDetails />
        </Col>
      </Row>
    </>
  );
};
export default Profile;
