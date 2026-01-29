import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaFacebookF,
  FaTiktok,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa';
import NAV_MENU from '@constants/menu';
import ROUTES from '@constants/routes';
import styles from './sidebar.module.scss';

type SetBool = (value: boolean | ((prev: boolean) => boolean)) => void;

type SidebarProps = {
  isOpen: boolean;
  setIsOpen: SetBool;
};

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setIsOpen]);

  return (
    <>
      {isOpen && <div className={styles.backdrop} onClick={() => setIsOpen(false)} />}

      <aside
        className={`${styles.sidebar} ${
          isOpen ? styles.open : ''
        } d-flex flex-column p-3 text-white vh-100`}
      >
        <div className="fs-5 fw-bold mb-3">Student Hub</div>

        <nav className="d-flex flex-column flex-grow-1">
          <div className="d-flex flex-column gap-2">
            {NAV_MENU.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto d-flex flex-column gap-3 pt-3">
            <NavLink
              to={ROUTES.CONTACT.href}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
              onClick={() => setIsOpen(false)}
            >
              {ROUTES.CONTACT.name}
            </NavLink>

            <div className="d-flex gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
