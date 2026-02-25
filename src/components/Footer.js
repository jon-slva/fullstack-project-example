import Link from 'next/link';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerLeft}>
          <p>&copy; {currentYear} FE Platform. All rights reserved.</p>
        </div>
        
        <div className={styles.footerLinks}>
          <Link href="/terms" className={styles.footerLink}>
            Terms of Service
          </Link>
          <Link href="/privacy" className={styles.footerLink}>
            Privacy Policy
          </Link>
          <Link href="/contact" className={styles.footerLink}>
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}