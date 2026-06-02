"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import VideoCard from '../../components/VideoCard';
import VideoSkeleton from '../../components/VideoSkeleton';
import styles from '../(home)/page.module.css';

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('/api/videos')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(v =>
          v.title.toLowerCase().includes(q.toLowerCase()) ||
          v.channel.toLowerCase().includes(q.toLowerCase())
        );
        setVideos(filtered);
        setLoading(false);
      });
  }, [q]);

  return (
    <div>
      <h2 style={{padding: '16px', color: 'var(--text-primary)'}}>Результаты поиска: {q}</h2>
      <div className={styles.videoGrid}>
        {loading ? <VideoSkeleton /> : videos.length === 0 ? (
          <p style={{padding: '32px', color: 'var(--text-secondary)'}}>Ничего не найдено</p>
        ) : (
          videos.map(video => <VideoCard key={video.id} video={video} />)
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<VideoSkeleton />}>
      <SearchResults />
    </Suspense>
  );
}
