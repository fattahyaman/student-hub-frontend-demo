import { useEffect, useMemo, useState } from 'react';
import { Badge, Card, Spinner, Table } from 'react-bootstrap';
import { FiEye, FiEdit2, FiTrash2, FiFileText } from 'react-icons/fi';
import type { DocStatus, StudentDoc } from '@app/types/document';
import { dummyDocuments } from '@services/dummyData/documents';

// Maps document status to Bootstrap badge variants
const statusVariant = (s: DocStatus) =>
  s === 'Verified' ? 'success' : s === 'Pending' ? 'warning' : 'danger';

const Documents = () => {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<StudentDoc[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate async fetch for documents data
  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(dummyDocuments);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Filter documents based on the search query (memoized for performance)
  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((doc) => doc.name.toLowerCase().includes(q));
  }, [query, items]);

  return (
    <div className="px-4 py-4 w-100 h-100">
      <div className="mb-4">
        <h4 className="mb-1">Documents</h4>
        <p className="text-muted mb-0">
          Below is the list of documents you have submitted and their current status.
        </p>
      </div>

      <Card className="docs-card shadow-sm">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 border-bottom">
          <div>
            <h5 className="m-0">Submitted Documents</h5>
            <div className="text-muted small">Manage and track verification status</div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <input
              className="form-control"
              style={{ width: 240 }}
              placeholder="Search documents..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="btn-primary-custom">
              Upload
            </button>
          </div>
        </div>

        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-4">
              <Spinner animation="border" />
            </div>
          ) : (
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">Document Name</th>
                  <th>Category</th>
                  <th>Uploaded On</th>
                  <th>Status</th>
                  <th className="text-end pe-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      No documents found.
                    </td>
                  </tr>
                ) : (
                  filteredDocs.map((doc) => (
                    <tr key={doc.id}>
                      <td className="ps-3">
                        <div className="d-flex align-items-center gap-2">
                          <span className="docs-file-icon">
                            <FiFileText size={16} />
                          </span>
                          <span className="fw-semibold">{doc.name}</span>
                        </div>
                      </td>
                      <td>{doc.category}</td>
                      <td>{doc.uploadedAt}</td>
                      <td>
                        <Badge pill bg={statusVariant(doc.status)}>
                          {doc.status}
                        </Badge>
                      </td>

                      <td className="text-end pe-3">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            aria-label="View"
                            className="btn btn-sm d-inline-flex align-items-center justify-content-center"
                            style={{
                              background: 'var(--gradient-bg)',
                              color: '#fff',
                            }}
                          >
                            <FiEye size={16} />
                          </button>

                          <button
                            type="button"
                            aria-label="Edit"
                            className="btn btn-sm d-inline-flex align-items-center justify-content-center"
                            style={{
                              background: 'var(--gradient-bg)',
                              color: '#fff',
                            }}
                          >
                            <FiEdit2 size={16} />
                          </button>

                          <button
                            type="button"
                            aria-label="Delete"
                            className="btn btn-sm d-inline-flex align-items-center justify-content-center"
                            style={{
                              background: 'var(--gradient-bg)',
                              color: '#fff',
                            }}
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};
export default Documents;
