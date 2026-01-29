import { Navigate, Route, Routes } from 'react-router-dom';
import { NotificationsProvider } from '@context/notification/provider';
import { NewsProvider } from '@context/news/provider';
import Profile from '@pages/profile';
import Contact from '@pages/contact';
import Documents from '@pages/documents';
import Dashboard from '@pages/dashboard';
import Layout from '@lib/layout';

export default function App() {
  return (
    <NotificationsProvider>
      {/* Provides global news state to the entire app */}
      <NewsProvider>
        <Routes>
          {/* Shared layout wrapper for all pages */}
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </NewsProvider>
    </NotificationsProvider>
  );
}
