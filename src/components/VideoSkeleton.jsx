    "use client";
import styles from './VideoSkeleton.module.css';

export default function VideoSkeleton() {
  const skeletons = Array(8).fill(0);

  return (
    <div className={styles.skeletonGrid}>
      {skeletons.map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          {/* Video rasmi joyi */}
          <div className={`${styles.thumbnail} ${styles.shimmer}`} />
          
          {/* Tafsilotlar joyi */}
          <div className={styles.details}>
            <div className={`${styles.avatar} ${styles.shimmer}`} />
            <div className={styles.textWrapper}>
              <div className={`${styles.titleLine} ${styles.shimmer}`} />
              <div className={`${styles.metaLine} ${styles.shimmer}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}