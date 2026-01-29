import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FaBars } from 'react-icons/fa';
import Sidebar from '../sidebar';
import styles from './styles.module.scss';

const Layout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className={styles.content}>
        <header className={styles.header}>
          <button
            className={styles.headerHamburger}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((s) => !s)}
          >
            <FaBars />
          </button>
          <div className={styles.headerTitle}>Student Hub</div>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default Layout;
