import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  DndContext,
  PointerSensor,
  DragOverlay,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
  closestCenter,
} from '@dnd-kit/core';

import {arrayMove } from '@dnd-kit/sortable';

// import { CSS } from '@dnd-kit/utilities';

import { videos } from '../data/videos/index';
import { categories } from '../data/categories';
import { getCategoryAndDescendants } from '../data/categoryUtils';
import { filterVideos } from '../data/videoUtils';

import DraggableVideoCard from '../components/playlist/DraggableVideoCard';
import PlaylistDropzone from '../components/playlist/PlaylistDropzone';
import Sidebar from '../components/Sidebar';

const BATCH_SIZE = 30;

// Определение зоны сброса
function customCollisionDetection(args) {
  // Если перемещаем элемент внутри плейлиста,
  // ищем именно другой элемент, а не всю область плейлиста.
  if (typeof args.active.id === 'string') {
    const sortableContainers = args.droppableContainers.filter(
      (container) => container.id !== 'playlist-dropzone'
    );

    return closestCenter({
      ...args,
      droppableContainers: sortableContainers,
    });
  }

  // Для видео из каталога оставляем прежнюю логику.
  const pointerCollisions = pointerWithin(args);

  if (pointerCollisions.length > 0) {
    return pointerCollisions;
  }

  return rectIntersection(args);
}

// Основная страница создания плейлиста
function PlaylistPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const [playlistVideos, setPlaylistVideos] = useState([]);  
  const [activeVideo, setActiveVideo] = useState(null);

  const [playlistName, setPlaylistName] = useState('');

  const [savedPlaylists, setSavedPlaylists] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('hometube-playlists')
      ) || [];
    } catch {
      return [];
    }
  }); 

  const loadMoreTriggerRef = useRef(null);

  const [searchParams] = useSearchParams();  
  const searchQuery = searchParams.get('search') || '';
  const editPlaylistId = searchParams.get('edit');

   // Загрузка плейлиста для редактирования
  useEffect(() => {
    if (!editPlaylistId) {
      setPlaylistVideos([]);
      setPlaylistName('');
      return;
    }

    try {
      const playlists = JSON.parse(
        localStorage.getItem('hometube-playlists')
      ) || [];

      const playlist = playlists.find(
        (item) => item.id === editPlaylistId
      );

      if (playlist) {
        setPlaylistVideos(playlist.videos || []);
        setPlaylistName(playlist.name || '');
      }
    } catch (error) {
      console.error('Ошибка загрузки плейлиста:', error);
    }
  }, [editPlaylistId]);

  // Настройка перетаскивания мышью
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Фильтрация по категории
  const selectedCategoryIds =
    selectedCategory === 'all'
      ? null
      : getCategoryAndDescendants(selectedCategory);

  const categoryFilteredVideos =
    selectedCategoryIds === null
      ? videos
      : videos.filter((video) =>
          selectedCategoryIds.includes(video.categoryId)
        );

  // Фильтрация по поисковому запросу
  const filteredVideos = filterVideos(
    searchQuery,
    categoryFilteredVideos
  );

  // Сброс количества отображаемых видео
  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [selectedCategory, searchQuery]);

  const videosToRender = filteredVideos.slice(0, visibleCount);

  // Автоматическая подгрузка видео
  useEffect(() => {
    const trigger = loadMoreTriggerRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (
        entry.isIntersecting &&
        visibleCount < filteredVideos.length
      ) {
        setVisibleCount((prevCount) => prevCount + BATCH_SIZE);
      }
    });

    observer.observe(trigger);

    return () => observer.disconnect();
  }, [visibleCount, filteredVideos.length]);

  const currentCategory = categories.find(
    (category) => category.id === selectedCategory
  );

  // Начало перетаскивания
  function handleDragStart(event) {
    const video = videos.find(
      (item) => item.id === event.active.id
    );

    setActiveVideo(video || null);
  }

  // Завершение перетаскивания
  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) {
      setActiveVideo(null);
      return;
    }

    // Проверяем, перетаскиваем ли мы видео,
    // которое уже находится в плейлисте
    const isPlaylistVideo = playlistVideos.some(
      (item) => item.video === active.id
    );

    if (isPlaylistVideo) {
      // Перемещение внутри плейлиста
      const oldIndex = playlistVideos.findIndex(
        (item) => item.video === active.id
      );

      const newIndex = playlistVideos.findIndex(
        (item) => item.video === over.id
      );

      if (newIndex !== -1 && oldIndex !== newIndex) {
        setPlaylistVideos((prevVideos) =>
          arrayMove(prevVideos, oldIndex, newIndex)
        );
      }
    } else {
      // Добавление видео из каталога
      const video = videos.find(
        (item) => item.id === active.id
      );

      const isPlaylistDropzone =
        over.id === 'playlist-dropzone' ||
        playlistVideos.some((item) => item.video === over.id);

      if (video && isPlaylistDropzone) {
        setPlaylistVideos((prevVideos) => {
          if (prevVideos.some(
            (item) => item.video === video.video
          )) {
            return prevVideos;
          }

          return [...prevVideos, video];
        });
      }
    }

    setActiveVideo(null);
  }

  // Удаление видео из плейлиста
  function removeFromPlaylist(videoPath) {
    setPlaylistVideos((prevVideos) =>
      prevVideos.filter((item) => item.video !== videoPath)
    );
  }

  // Сохранение плейлиста
  function savePlaylist() {
    const name = playlistName.trim();

    if (!name || playlistVideos.length === 0) {
      return;
    }

    let updatedPlaylists;

    if (editPlaylistId) {
      // Обновляем существующий плейлист
      updatedPlaylists = savedPlaylists.map((item) =>
        item.id === editPlaylistId
          ? {
              ...item,
              name,
              videos: [...playlistVideos],
            }
          : item
      );
    } else {
      // Создаём новый плейлист
      updatedPlaylists = [
        ...savedPlaylists,
        {
          id: Date.now().toString(),
          name,
          videos: [...playlistVideos],
        },
      ];
    }

    setSavedPlaylists(updatedPlaylists);

    localStorage.setItem(
      'hometube-playlists',
      JSON.stringify(updatedPlaylists)
    );

    // Уведомляем Sidebar об изменении плейлистов
    window.dispatchEvent(
      new Event('hometube-playlists-updated')
    );

    // Очищаем название только при создании нового плейлиста
    if (!editPlaylistId) {
      setPlaylistName('');
    }
  }

  // Загрузка сохранённого плейлиста
  function loadPlaylist(playlist) {
    setPlaylistVideos(playlist.videos);
    setPlaylistName(playlist.name);
  }

  return (
    <>
      <Sidebar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={customCollisionDetection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveVideo(null)}
      >
        <div className="playlist-page">

          {/* Каталог видео */}
          <main className="playlist-content">
            <h2>
              {searchQuery
                ? `Результаты поиска: "${searchQuery}"`
                : currentCategory?.title ?? 'Мультики'}
            </h2>

            {filteredVideos.length === 0 ? (
              <div className="empty-state">
                <div>🎬</div>
                <h3>Ничего не найдено</h3>
                <p>
                  Попробуйте изменить поисковый запрос
                  или выбрать другую категорию.
                </p>
              </div>
            ) : (
              <>
                <div className="video-grid">
                  {videosToRender.map((video) => (
                    <DraggableVideoCard
                      key={video.id}
                      video={video}
                    />
                  ))}
                </div>

                {visibleCount < filteredVideos.length && (
                  <div
                    ref={loadMoreTriggerRef}
                    style={{
                      height: '40px',
                      margin: '20px 0',
                    }}
                  />
                )}
              </>
            )}
          </main>

          {/* Правая область плейлиста */}
          <PlaylistDropzone
            playlistVideos={playlistVideos}
            removeFromPlaylist={removeFromPlaylist}
            playlistName={playlistName}
            setPlaylistName={setPlaylistName}
            savePlaylist={savePlaylist}
            savedPlaylists={savedPlaylists}
            loadPlaylist={loadPlaylist}
          />
        </div>

        {/* Визуальное отображение перетаскиваемого видео */}
        <DragOverlay>
          {activeVideo ? (
            <div className="playlist-drag-overlay">
              {activeVideo.title}
            </div>
          ) : null}
        </DragOverlay>

      </DndContext>
    </>
  );
}

export default PlaylistPage;
