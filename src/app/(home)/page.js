"use client";
import { useState, useEffect } from 'react';
import VideoSkeleton from '../../components/VideoSkeleton';
import VideoCard from '../../components/VideoCard';
import styles from './page.module.css';

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/videos')
      .then(res => res.json())
      .then(data => {
        setVideos(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.videoGrid}>
        {loading ? (
          <VideoSkeleton />
        ) : (
          videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))
        )}
      </div>
    </div>
  );
}
