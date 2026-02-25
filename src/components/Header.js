import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Header.module.css';

export default function Header() {
  return (
    <div className={styles.header}>
      <div className={styles.headerRight}>
        <div className={styles.searchContainer}>
          <button className={styles.searchButton}>
            <Image src="/icons/search-icon.svg" alt="Search" width={24} height={24} />
          </button>
        </div>
        <div className={styles.iconContainer}>
          <Link href="/messages">
            <span className={styles.iconWrapper}>
              <Image src="/icons/message-circle-icon.svg" alt="Messages" width={24} height={24} />
              <span className={styles.notificationDot}>1</span>
            </span>
          </Link>
        </div>
        <div className={styles.iconContainer}>
          <Link href="/notifications">
            <span className={styles.iconWrapper}>
              <Image src="/icons/notification-icon.svg" alt="Notifications" width={24} height={24} />
              <span className={styles.notificationDot}>3</span>
            </span>
          </Link>
        </div>
        <div className={styles.profileContainer}>
          <Link href="/profile">
            <Image 
              src="/profile-image.jpg" 
              alt="Profile" 
              width={40} 
              height={40} 
              className={styles.profileImage} 
            />
          </Link>
        </div>
      </div>
    </div>
  );
}