export type DocStatus = 'Verified' | 'Pending' | 'Rejected';

export type StudentDoc = {
  id: string;
  name: string;
  category: string;
  uploadedAt: string;
  status: DocStatus;
};
