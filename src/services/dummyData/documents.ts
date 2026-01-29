import type { StudentDoc } from '../../types/document';

export const dummyDocuments: StudentDoc[] = [
  {
    id: '1',
    name: 'Passport.pdf',
    category: 'Identity',
    uploadedAt: '15 Jan 2026',
    status: 'Rejected',
  },
  {
    id: '2',
    name: 'Bachelor_Degree_Certificate.pdf',
    category: 'Education',
    uploadedAt: '16 Jan 2026',
    status: 'Verified',
  },
  {
    id: '3',
    name: 'Bachelor_Transcript.pdf',
    category: 'Education',
    uploadedAt: '16 Jan 2026',
    status: 'Rejected',
  },
  {
    id: '4',
    name: 'Master_Degree_Certificate.pdf',
    category: 'Education',
    uploadedAt: '18 Jan 2026',
    status: 'Pending',
  },
  {
    id: '5',
    name: 'Master_Transcript.pdf',
    category: 'Education',
    uploadedAt: '18 Jan 2026',
    status: 'Pending',
  },
  {
    id: '6',
    name: 'Experience_Letter_Company_A.pdf',
    category: 'Experience',
    uploadedAt: '19 Jan 2026',
    status: 'Verified',
  },
  {
    id: '7',
    name: 'Experience_Letter_Company_B.pdf',
    category: 'Experience',
    uploadedAt: '19 Jan 2026',
    status: 'Pending',
  },
  {
    id: '8',
    name: 'IELTS_Test_Report.pdf',
    category: 'Language',
    uploadedAt: '20 Jan 2026',
    status: 'Verified',
  },
];
