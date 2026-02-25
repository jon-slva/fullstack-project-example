import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Head from 'next/head';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import styles from '../styles/Layout.module.css';

export default function Layout({ children, title = 'Fourth Effect Platform' }) {
  const currentYear = new Date().getFullYear();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className={styles.layoutContainer}>
      {/* Header */}
      <Head>
        <title>{title}</title>
        <meta name="description" content="FE Platform Dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/fe-logo.svg" />
      </Head>

      {/* Main content */}
      <Sidebar collapsed={sidebarCollapsed} toggleSidebar={toggleSidebar} />

      <div className={`${styles.mainContent} ${sidebarCollapsed ? styles.expanded : ''}`}>
        <Header />
        <main className={styles.mainArea}>{children}</main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
