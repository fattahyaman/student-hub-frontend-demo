import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Card, Col, Form, Row } from 'react-bootstrap';
import type { ContactFormData } from '@app/types/contact.ts';
import styles from './styles.module.scss';

// Initial form values (matches ContactFormData type)
const initialState: ContactFormData = {
  topic: '',
  title: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: '',
  country: '',
  profession: '',
  company: '',
  message: '',
  acceptTerms: false,
};

const Contact = () => {
   // Formik handles form state, validation, and submit logic
  const formik = useFormik<ContactFormData>({
    enableReinitialize: true,
    initialValues: initialState,
    validationSchema: Yup.object({
      firstName: Yup.string().required('Please enter first name.'),
      lastName: Yup.string().required('Please enter last name.'),
      email: Yup.string().email('Please enter a valid email.').required('Please enter email.'),
      phone: Yup.string(),
      city: Yup.string(),
      country: Yup.string(),
      profession: Yup.string(),
      message: Yup.string().required('Please enter your message.'),
      acceptTerms: Yup.boolean()
        .oneOf([true], 'You must accept the terms and conditions.')
        .required('You must accept the terms and conditions.'),
    }),
    onSubmit: async (_values, helpers) => {
      try {
        // to be implemented
        helpers.resetForm();
      } catch (err) {
        console.log(err);
      }
    },
  });
// Reset all fields back to initial values
  const onCancel = () => formik.resetForm();

  return (
    <div className="px-4 py-4 w-100 h-100">
      <div className="mb-4">
        <h4 className="mb-1">Contact Us</h4>
        <p className="text-muted mb-0">
          Fill in your details and send us your message. We’ll reply by email.
        </p>
      </div>

      <Card className={styles.contactCard}>
        <Card.Body className="p-3 p-lg-4">
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              formik.handleSubmit();
            }}
          >
            <Row className="g-3">
              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>
                    First name <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="firstName"
                    value={formik.values.firstName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.firstName && formik.errors.firstName)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.firstName}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>
                    Last name <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="lastName"
                    value={formik.values.lastName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.lastName && formik.errors.lastName)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.lastName}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>
                    Email <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.email && formik.errors.email)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.email}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.phone && formik.errors.phone)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.phone}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={4}>
                <Form.Group>
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="city"
                    value={formik.values.city}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.city && formik.errors.city)}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.city}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={4}>
                <Form.Group>
                  <Form.Label>Country</Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="country"
                    value={formik.values.country}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.country && formik.errors.country)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.country}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={4}>
                <Form.Group>
                  <Form.Label>Profession</Form.Label>
                  <Form.Control
                    className="form-control-lg"
                    name="profession"
                    value={formik.values.profession}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.profession && formik.errors.profession)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.profession}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group>
                  <Form.Label>
                    Message <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    className="form-control-lg contact-textarea"
                    name="message"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.message && formik.errors.message)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="contact-hint mt-2">
                  We will contact you via the email address you provided.
                </div>
              </Col>

              <Col xs={12}>
                <Form.Group className="contact-terms">
                  <Form.Check
                    type="checkbox"
                    id="acceptTerms"
                    name="acceptTerms"
                    checked={formik.values.acceptTerms}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={!!(formik.touched.acceptTerms && formik.errors.acceptTerms)}
                    label={
                      <>
                        I accept the{' '}
                        <a href="/terms" target="_blank" rel="noopener noreferrer">
                          Terms & Conditions
                        </a>
                        .
                      </>
                    }
                  />

                  <Form.Control.Feedback type="invalid">
                    {formik.errors.acceptTerms}
                  </Form.Control.Feedback>

                  <div className="contact-terms-text mt-2">
                    Your personal data will be stored securely and used only to respond to your
                    inquiry. All data is automatically deleted within <strong>20 days</strong>.
                  </div>
                </Form.Group>
              </Col>

              <Col xs={12} className="d-flex justify-content-end gap-3 mt-3">
                <button type="submit" className="btn-primary-custom">
                  Send
                </button>

                <button type="button" className="btn-primary-custom btn-outline" onClick={onCancel}>
                  Cancel
                </button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};
export default Contact;
