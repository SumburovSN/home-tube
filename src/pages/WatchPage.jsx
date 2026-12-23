
import {
  useEffect,
  useRef,
  useCallback,
  useState,
  useMemo,
} from 'react';

import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { videos } from '../data/videos/index';

import {
  getRecommendations,
  getNextVideo,
} from '../data/videoUtils';

import FullscreenNavigation from '../components/FullscreenNavigation';
import VideoCard from '../components/VideoCard';


function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNavigation, setShowNavigation] = useState(false);
  const [showFullScreenButton, setShowFullScreenButton] = useState(false);

  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const hideTimeoutRef = useRef(null);


  // Пользовательский плейлист
  const playlist = location.state?.playlist || null;
  const playlistName = location.state?.playlistName || '';

  // Текущее видео
  const video = playlist
    ? playlist.find((item) => item.id === Number(id))
    : videos.find((item) => item.id === Number(id));

  // Рекомендации для обычного просмотра
  const recommendations = useMemo(() => {
    return video
      ? location.state?.recommendations || getRecommendations(video, videos)
      : [];
  }, [video, location.state?.recommendations]);

  // Активная последовательность видео
  const activeSequence = playlist || recommendations;


  // Переход к выбранному видео
  const handleVideoSelect = useCallback((selectedVideo) => {
    navigate(`/watch/${selectedVideo.id}`, {
      state: playlist
        ? {
            playlist,
            playlistName,
          }
        : {
            recommendations,
          },
    });
  }, [
    navigate,
    playlist,
    playlistName,
    recommendations,
  ]);


  // Переход к следующему видео
  const handleNextVideo = useCallback(() => {
    const nextVideo = getNextVideo(video, activeSequence);

    if (nextVideo) {
      handleVideoSelect(nextVideo);
    }
  }, [
    video,
    activeSequence,
    handleVideoSelect,
  ]);


  // Переключение полноэкранного режима
  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await playerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const handlePlayerDoubleClick = () => {
    toggleFullscreen();
  };


  // Прокручиваем страницу наверх при смене видео
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [id]);


  // Автоматический переход после окончания видео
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


  // Отслеживаем изменение полноэкранного режима
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreen = document.fullscreenElement === playerRef.current;

      setIsFullscreen(fullscreen);
      setShowNavigation(false);
      setShowFullScreenButton(!fullscreen);

      clearTimeout(hideTimeoutRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);


  // Показываем элементы управления при движении мыши
  const handlePlayerMouseMove = () => {
    if (!isFullscreen) return;

    setShowNavigation(true);
    setShowFullScreenButton(true);

    clearTimeout(hideTimeoutRef.current);

    hideTimeoutRef.current = setTimeout(() => {
      setShowNavigation(false);
      setShowFullScreenButton(false);
    }, 3000);
  };


  // Очищаем таймер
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


  // Управление воспроизведением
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
          onDoubleClick={handlePlayerDoubleClick}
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
            <FullscreenNavigation
              video={video}
              sequence={activeSequence}
              onVideoSelect={handleVideoSelect}
              visible={showNavigation}
            />
          )}

          {isFullscreen && (
            <button
              className={`fullscreen-button ${showFullScreenButton ? 'visible' : ''}`}
              onClick={toggleFullscreen}
              onDoubleClick={(e) => e.stopPropagation()}
              title="Выйти из полноэкранного режима"
              aria-label="Выйти из полноэкранного режима"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" />
              </svg>
            </button>
          )}

          {!isFullscreen && (
            <button
              className="fullscreen-button visible"
              onDoubleClick={(e) => e.stopPropagation()}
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
        <h2>{playlist ? playlistName : 'Похожие видео'}</h2>

        {activeSequence.map((item) => (
          <VideoCard
            key={item.id}
            video={item}
            navigationState={
              playlist
                ? { playlist, playlistName }
                : { recommendations: activeSequence }
            }
          />
        ))}
      </aside>
    </main>
  );
}

export default WatchPage;


// import {useEffect, useRef, useCallback, useState,} from 'react';
// import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';

// import { videos } from '../data/videos/index';
// import {
//   getRecommendations,
//   getNextVideo,
// } from '../data/videoUtils';

// import FullscreenNavigation from '../components/FullscreenNavigation';

// import VideoCard from '../components/VideoCard';

// function WatchPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [showNavigation, setShowNavigation] = useState(false);  
//   const [showFullScreenButton, setShowFullScreenButton] = useState(false);

//   const playerRef = useRef(null);
//   const videoRef = useRef(null);
//   const hideTimeoutRef = useRef(null);


//   // Получаем плейлист, если переход выполнен из Sidebar
// const playlist = location.state?.playlist || null;
// const playlistName = location.state?.playlistName || '';

// // Текущее видео
// const video = playlist
//   ? playlist.find((item) => item.id === Number(id))
//   : videos.find((item) => item.id === Number(id));

// // Список рекомендаций для обычного просмотра
// const recommendations = video
//   ? location.state?.recommendations || getRecommendations(video, videos)
//   : [];

// const activeSequence = playlist || recommendations;

// // Позиция текущего видео в плейлисте
// const playlistIndex = playlist
//   ? playlist.findIndex((item) => item.video === video?.video)
//   : -1;

// // Проверяем, есть ли следующее видео
// const hasNextVideo = playlist
//   ? playlistIndex !== -1 && playlistIndex < playlist.length - 1
//   : recommendations.length > 0 && Boolean(getNextVideo(video, recommendations));

// // Переход к следующему видео
// const handleNextVideo = useCallback(() => {
//   let nextVideo;

//   if (playlist) {
//     if (playlistIndex === -1) return;

//     nextVideo = playlist[playlistIndex + 1];

//     if (!nextVideo) return;

//     navigate(`/watch/${nextVideo.id}`, {
//       state: {
//         playlist,
//         playlistName,
//       },
//     });

//     return;
//   }

//   if (recommendations.length === 0) return;

//   nextVideo = getNextVideo(video, recommendations);

//   if (nextVideo) {
//     navigate(`/watch/${nextVideo.id}`, {
//       state: { recommendations },
//     });
//   }
//   }, [
//     playlist,
//     playlistIndex,
//     playlistName,
//     video,
//     recommendations,
//     navigate,
//   ]);

//   const handleVideoSelect = useCallback((selectedVideo) => {
//     navigate(`/watch/${selectedVideo.id}`, {
//       state: playlist
//         ? {
//             playlist,
//             playlistName,
//           }
//         : {
//             recommendations,
//           },
//     });
//   }, [
//     navigate,
//     playlist,
//     playlistName,
//     recommendations,
//   ]);
  
//   const toggleFullscreen = async () => {
//     if (!document.fullscreenElement) {
//       await playerRef.current?.requestFullscreen();
//     } else {
//       await document.exitFullscreen();
//     }
//   };

//   const handlePlayerDoubleClick = () => {
//     toggleFullscreen();
//   };

//   // Прокручиваем страницу наверх при смене видео
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: 'instant',
//     });
//   }, [id]);

//   // Автоматически переходим к следующему видео после завершения
//   useEffect(() => {
//     const videoElement = videoRef.current;

//     if (!videoElement || !video) return;

//     const handleEnded = () => {
//       handleNextVideo();
//     };

//     videoElement.addEventListener('ended', handleEnded);

//     return () => {
//       videoElement.removeEventListener('ended', handleEnded);
//     };
//   }, [video, handleNextVideo]);

//   useEffect(() => {
//     const handleFullscreenChange = () => {
//       const fullscreen = document.fullscreenElement === playerRef.current;

//       setIsFullscreen(fullscreen);
//       setShowNavigation(false);
//       // setShowNextButton(false);
//       setShowFullScreenButton(!fullscreen);

//       clearTimeout(hideTimeoutRef.current);
//     };

//     document.addEventListener('fullscreenchange', handleFullscreenChange);

//     return () => {
//       document.removeEventListener('fullscreenchange', handleFullscreenChange);
//     };
//   }, []);

//   const handlePlayerMouseMove = () => {
//     if (!isFullscreen) return;

//     // setShowNextButton(true);
//     setShowNavigation(true);
//     setShowFullScreenButton(true);

//     clearTimeout(hideTimeoutRef.current);

//     hideTimeoutRef.current = setTimeout(() => {
//       setShowNavigation(false);
//       // setShowNextButton(false);
//       setShowFullScreenButton(false);
//     }, 3000);
//   };

//   useEffect(() => {
//     return () => {
//       clearTimeout(hideTimeoutRef.current);
//     };
//   }, []);

//   // Если видео не найдено
//   if (!video) {
//     return (
//       <main className="content">
//         <h1>Видео не найдено</h1>
//         <Link to="/">← Вернуться на главную</Link>
//       </main>
//     );
//   }

//   const handleVideoClick = () => {
//     const videoElement = videoRef.current;

//     if (!videoElement) return;

//     if (videoElement.paused) {
//       videoElement.play();
//     } else {
//       videoElement.pause();
//     }
//   };

//   return (
//     <main className="watch-page">
//       <div className="watch-main">
//         <div
//           className="player"
//           ref={playerRef}
//           onMouseMove={handlePlayerMouseMove}
//           onDoubleClick={handlePlayerDoubleClick}
//         >
//           <video
//             ref={videoRef}
//             src={video.video}
//             controls
//             controlsList="nofullscreen"
//             autoPlay
//             playsInline
//             onClick={handleVideoClick}
//           />

//           {isFullscreen && (
//             <FullscreenNavigation
//               video={video}
//               sequence={activeSequence}
//               onVideoSelect={handleVideoSelect}
//               visible={showNavigation}
//             />
//           )}

//           {isFullscreen && (
//             <>
//               {/* <button
//                 className={`next-video-button ${showNextButton ? 'visible' : ''}`}
//                 onClick={handleNextVideo}
//                 onDoubleClick={(e) => e.stopPropagation()}
//                 disabled={!hasNextVideo}
//                 // disabled={recommendations.length === 0}
//                 title="Следующее видео"
//                 aria-label="Следующее видео"
//               >
//                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                   <circle cx="12" cy="12" r="10" />
//                   <path d="M10 7.5L17 12l-7 4.5z" />
//                 </svg>
//               </button> */}

//               <button
//                 className={`fullscreen-button ${showFullScreenButton ? 'visible' : ''}`}                
//                 onClick={toggleFullscreen}
//                 onDoubleClick={(e) => e.stopPropagation()}
//                 title="Выйти из полноэкранного режима"
//                 aria-label="Выйти из полноэкранного режима"
//               >
//                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                   <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" />                  
//                 </svg>
//               </button>
//             </>
//           )}

//           {!isFullscreen && (
//             <button
//               className="fullscreen-button visible"              
//               onDoubleClick={(e) => e.stopPropagation()}
//               onClick={toggleFullscreen}
//               title="Полноэкранный режим"
//               aria-label="Полноэкранный режим"
//             >
//               <svg viewBox="0 0 24 24" aria-hidden="true">
//                 <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" />
//               </svg>
//             </button>
//           )}
//         </div>
//         <h1>{video.title}</h1>
//         <p className="watch-category">{video.category}</p>
//       </div>

//       <aside className="recommendations">
//         <h2>{playlist ? playlistName : 'Похожие видео'}</h2>

//         {(playlist || recommendations).map((item) => (
//           <VideoCard
//             key={item.id}
//             video={item}
//           />
//         ))}
//       </aside>
      
//     </main>
//   );
// }

// export default WatchPage;
