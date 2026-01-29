import { useEffect, useState } from 'react';
import { Card, Col, Container, Form, ListGroup, Row, Spinner } from 'react-bootstrap';
import { FiEdit2 } from 'react-icons/fi';
import { dummyProfile } from '@services/dummyData/profile';
import type { StudentProfile } from '@app/types/profile';
import styles from './styles.module.scss';

// Displays a label-value pair with graceful fallback for missing data
const InfoItem = ({ label, value }: { label: string; value?: string | null }) => {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-start gap-3">
      <span className="text-muted small">{label}</span>
      <span className="fw-semibold text-end">
        {value ? value : <span className="text-muted">—</span>}
      </span>
    </ListGroup.Item>
  );
};

const ProfileDetails = () => {
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

    // Simulate API call to fetch profile data
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudent(dummyProfile);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Container fluid className="px-4 py-4 d-flex">
      {loading ? (
        <div className="flex-grow-1 d-flex justify-content-center align-items-center h-100">
          <Spinner animation="border" />
        </div>
      ) : (
        <Card className={`${styles.accentCard} shadow-sm`}>
          <Card.Body className="p-4 border-bottom">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-3">
                {student?.imageUrl && (
                  <img src={student?.imageUrl} alt="Profile" className="profileAvatarLarge" />
                )}
                <div className="min-w-0">
                  <h4 className="mb-1 text-truncate">{student?.fullName}</h4>
                  <div className="text-muted small text-truncate">{student?.email}</div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-outline-secondary d-flex align-items-center gap-2"
              >
                <FiEdit2 />
                Edit profile
              </button>
            </div>
          </Card.Body>

          <Card.Body className="p-4">
            <Row className="g-4">
              <Col xs={12} lg={6}>
                <Card className="accentCard h-100">
                  <Card.Body className="p-3">
                    <h6 className="mb-2 text-uppercase text-muted">Personal details</h6>
                    <ListGroup variant="flush">
                      <InfoItem label="Full name" value={student?.fullName} />
                      <InfoItem label="Email" value={student?.email} />
                      <InfoItem label="Phone" value={student?.phone} />
                      <InfoItem label="Address" value={student?.address} />
                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>
              <Col xs={12} lg={6}>
                <Card className="accentCard h-100">
                  <Card.Body className="p-3">
                    <h6 className="mb-2 text-uppercase text-muted">Student & course</h6>
                    <ListGroup variant="flush">
                      <InfoItem label="ID" value={student?.id} />
                      <InfoItem label="University" value={student?.university} />
                      <InfoItem label="Program" value={student?.program} />
                      <InfoItem label="City" value={student?.city} />
                    </ListGroup>

                    <Form.Text className="text-muted d-block mt-2">
                      Keep your details up to date to avoid issues with course access.
                    </Form.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col xs={12}>
                <Card className="accentCard">
                  <Card.Body className="p-3">
                    <h6 className="mb-2 text-uppercase text-muted">Contact details</h6>
                    <ListGroup variant="flush">
                      <InfoItem label="Primary email" value={student?.email} />
                      <InfoItem label="Primary phone" value={student?.phone} />
                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};
export default ProfileDetails;
