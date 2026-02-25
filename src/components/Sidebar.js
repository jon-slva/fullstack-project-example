import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Sidebar.module.css';

export default function Sidebar({ collapsed, toggleSidebar }) {
  const [activeLink, setActiveLink] = useState('dashboard');

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '/icons/dashboard-badge.svg' },
    { id: 'feed', label: 'Feed', icon: '/icons/feed-badge.svg' },
    { id: 'opportunities', label: 'Board Seat Exchange', icon: '/icons/bse-badge.svg' },
    { id: 'investmentClub', label: 'Investment Club', icon: '/icons/investmentclub-badge.svg' },
    { id: 'events', label: 'Events', icon: '/icons/events-badge.svg' },
    { id: 'giveGetsIntros', label: 'Give Gets & Intros', icon: '/icons/ggi-badge.svg' },
    { id: 'expertHub', label: 'Expert Hub', icon: '/icons/experthub-badge.svg' },
    { id: 'resources', label: 'Resources', icon: '/icons/resources-badge.svg' },
  ];

  const bottomItems = [
    { id: 'account', label: 'Account Settings', icon: '/icons/settings-icon.svg' },
    { id: 'helpCenter', label: 'Help Center', icon: '/icons/help-circle-icon.svg' },
  ];

  return (
    <div className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logoContainer}>
          <Image
            src="/fe-logo.svg"
            alt="Logo"
            width={collapsed ? 30 : 40}
            height={collapsed ? 30 : 40}
          />
          {!collapsed && <span className={styles.appName}>The Fourth Effect</span>}
        </div>
        <button className={styles.toggleButton} onClick={toggleSidebar}>
          <Image
            src={collapsed ? '/icons/expand-icon.svg' : '/icons/collapse-icon.svg'}
            alt={collapsed ? 'Expand' : 'Collapse'}
            width={26}
            height={26}
          />
        </button>
      </div>

      <nav className={styles.navigation}>
        <ul className={styles.navList}>
          {navigationItems.map((item) => (
            <li key={item.id} className={activeLink === item.id ? styles.active : ''}>
              <Link href={`/${item.id === 'dashboard' ? 'dashboard' : item.id}`}>
                <div className={styles.navItem} onClick={() => setActiveLink(item.id)}>
                  <Image src={item.icon} alt={item.label} width={24} height={24} />
                  {!collapsed && <span>{item.label}</span>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.bottomNav}>
        <Link href="/command-center">
          <span className={styles.navItem}>
            Command Center
          </span>
        </Link>
        <ul className={styles.navList}>
          {bottomItems.map((item) => (
            <li key={item.id}>
              <Link href={`/${item.id}`}>
                <div className={styles.navItem}>
                  <Image src={item.icon} alt={item.label} width={24} height={24} />
                  {!collapsed && <span>{item.label}</span>}
                </div>
              </Link>
            </li>
          ))}
          <li>
            <div className={styles.navItem}>
              <Image src="/icons/log-out-icon.svg" alt="Sign Out" width={24} height={24} />
              {!collapsed && <span>Sign Out</span>}
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
