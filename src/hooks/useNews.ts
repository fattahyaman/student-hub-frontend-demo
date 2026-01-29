import { useContext } from 'react';
import { NewsContext } from '@context/news/context';

const useNews = () => {
  const context = useContext(NewsContext);
  if (context === undefined) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};
export default useNews;
