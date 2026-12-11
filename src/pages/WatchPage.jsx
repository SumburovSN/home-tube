import {useEffect, useRef, useCallback, useState,} from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';

import { videos } from '../data/videos/index';
import { getRecommendations, getNextVideo } from '../data/videoUtils';

import VideoCard from '../components/VideoCard';

function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);

  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const hideTimeoutRef = useRef(null);


  const video = videos.find((item) => item.id === Number(id));

  // Список рекомендаций сохраняется при переходах между видео
  const recommendations = video
    ? location.state?.recommendations || getRecommendations(video, videos)
    : [];

  const handleNextVideo = useCallback(() => {
    if (recommendations.length === 0) return;

    const nextVideo = getNextVideo(video, recommendations);

    if (nextVideo) {
      navigate(`/watch/${nextVideo.id}`, {
        state: { recommendations },
      });
    }
  }, [video, recommendations, navigate]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await playerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  // Прокручиваем страницу наверх при смене видео
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [id]);

  // Автоматически переходим к следующему видео после завершения
  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement || !video) return;

    const handleEnded = () => {
      handleNextVideo();
    };

    videoElement.addEventListener('ended', handleEnded);

    return () => {
      videoElement.removeEventListener('ended', handleEnded);
    };
  }, [video, handleNextVideo]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreen = document.fullscreenElement === playerRef.current;

      setIsFullscreen(fullscreen);
      setShowNextButton(false);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handlePlayerMouseMove = () => {
    if (!isFullscreen) return;

    setShowNextButton(true);

    clearTimeout(hideTimeoutRef.current);

    hideTimeoutRef.current = setTimeout(() => {
      setShowNextButton(false);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  // Если видео не найдено
  if (!video) {
    return (
      <main className="content">
        <h1>Видео не найдено</h1>
        <Link to="/">← Вернуться на главную</Link>
      </main>
    );
  }

  const handleVideoClick = () => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    if (videoElement.paused) {
      videoElement.play();
    } else {
      videoElement.pause();
    }
  };

  return (
    <main className="watch-page">
      <div className="watch-main">
        <div
          className="player"
          ref={playerRef}
          onMouseMove={handlePlayerMouseMove}
        >
          <video
            ref={videoRef}
            src={video.video}
            controls
            controlsList="nofullscreen"
            autoPlay
            playsInline
            onClick={handleVideoClick}
          />

          {isFullscreen && (
            <>
              <button
                className={`next-video-button ${showNextButton ? 'visible' : ''}`}
                onClick={handleNextVideo}
                disabled={recommendations.length === 0}
                title="Следующее видео"
                aria-label="Следующее видео"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5v14l11-7L5 5z" />
                  <path d="M19 5v14" />
                </svg>
              </button>

              <button
                className="fullscreen-button"
                onClick={toggleFullscreen}
                title="Выйти из полноэкранного режима"
                aria-label="Выйти из полноэкранного режима"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
                </svg>
              </button>
            </>
          )}

          {!isFullscreen && (
            <button
              className="fullscreen-button"
              onClick={toggleFullscreen}
              title="Полноэкранный режим"
              aria-label="Полноэкранный режим"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" />
              </svg>
            </button>
          )}
        </div>
        <h1>{video.title}</h1>
        <p className="watch-category">{video.category}</p>
      </div>

      <aside className="recommendations">
        <h2>Похожие видео</h2>

        {recommendations.map((recommendedVideo) => (
          <VideoCard
            key={recommendedVideo.id}
            video={recommendedVideo}
          />
        ))}
      </aside>
    </main>
  );
}

export default WatchPage;
