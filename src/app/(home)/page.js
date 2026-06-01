"use client";
import { useState, useEffect } from 'react';
import VideoSkeleton from '../../components/VideoSkeleton'; // Papka chuqurligiga qarab ../ sonini tekshiring
import VideoCard from '../../components/VideoCard';     // Sizdagi video komponenti
import styles from './page.module.css';                  // CSS modulni ulash

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Videolar yuklanish simulyatsiyasi (1.5 soniyadan keyin videolar chiqadi)
    const timer = setTimeout(() => {
      // setVideos(yourData); 
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.videoGrid}>
        {loading ? (
          /* Yuklanish paytida skeletonlar chiroyli qator bo'lib chiqadi */
          <VideoSkeleton />
        ) : (
          /* Yuklanib bo'lingach videolar ham xuddi shu tartibda pastga qarab ketadi */
          videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))
        )}
      </div>
    </div>
  );
}