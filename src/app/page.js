"use client";
import { useState, useEffect } from 'react';
import VideoSkeleton from '../components/VideoSkeleton';
import VideoCard from '../components/VideoCard'; // Sizdagi video komponenti nomi nima bo'lsa o'shani qoldiring
import styles from './page.module.css'; // Yangi modulni ulash

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API yuklanish simulyatsiyasi
    const timer = setTimeout(() => {
      // setVideos(data);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      {loading ? (
        /* YUKLANAYOTGANDA SKELETON GRID ICHIDA CHIQADI */
        <div className={styles.videoGrid}>
          <VideoSkeleton />
        </div>
      ) : (
        /* VIDEOLAR HAM ASLIY GRID ICHIDA CHIQADI */
        <div className={styles.videoGrid}>
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}