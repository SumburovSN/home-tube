
import { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

import {
  DndContext,
  PointerSensor,
  DragOverlay,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core';

import { CSS } from '@dnd-kit/utilities';

import { videos } from '../data/videos/index';
import { categories } from '../data/categories';
import { getCategoryAndDescendants } from '../data/categoryUtils';
import { filterVideos } from '../data/videoUtils';

import VideoCard from '../components/VideoCard';
import Sidebar from '../components/Sidebar';

const BATCH_SIZE = 30;


// Карточка видео, которую можно перетаскивать
function DraggableVideoCard({ video }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: video.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.35 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="draggable-video"
    >
      <VideoCard video={video} />
    </div>
  );
}


// Определение зоны сброса
function customCollisionDetection(args) {
  const pointerCollisions = pointerWithin(args);

  if (pointerCollisions.length > 0) {
    return pointerCollisions;
  }

  return rectIntersection(args);
}


// Правая область плейлиста
function PlaylistDropzone({ playlistIds, removeFromPlaylist }) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'playlist-dropzone',
  });

  return (
    <aside
      ref={setNodeRef}
      className={`playlist-aside ${
        isOver ? 'playlist-aside-over' : ''
      }`}
    >
      <h2>Мой плейлист</h2>

      {playlistIds.length === 0 ? (
        <div className="playlist-empty">
          <div>📋</div>
          <p>
            Перетащите сюда видео из каталога,
            чтобы создать плейлист.
          </p>
        </div>
      ) : (
        <div className="playlist-items">
          {playlistIds.map((videoId, index) => {
            const video = videos.find(
              (item) => item.id === videoId
            );

            if (!video) return null;

            return (
              <div className="playlist-item" key={videoId}>
                <span className="playlist-item-number">
                  {index + 1}.
                </span>

                <Link
                  to={`/watch/${video.id}`}
                  className="playlist-item-link"
                >
                  <img src={video.thumbnail} alt="" />
                  <span>{video.title}</span>
                </Link>

                <button
                  className="playlist-remove"
                  onClick={() => removeFromPlaylist(videoId)}
                  title="Удалить из плейлиста"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}


// Основная страница создания плейлиста
function PlaylistPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const [playlistIds, setPlaylistIds] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  const loadMoreTriggerRef = useRef(null);

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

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

    if (over?.id === 'playlist-dropzone') {
      setPlaylistIds((prevIds) => {
        if (prevIds.includes(active.id)) {
          return prevIds;
        }

        return [...prevIds, active.id];
      });
    }

    setActiveVideo(null);
  }

  // Удаление видео из плейлиста
  function removeFromPlaylist(videoId) {
    setPlaylistIds((prevIds) =>
      prevIds.filter((id) => id !== videoId)
    );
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
            playlistIds={playlistIds}
            removeFromPlaylist={removeFromPlaylist}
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
