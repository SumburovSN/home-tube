import { Link } from 'react-router-dom';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Элемент плейлиста с возможностью изменения порядка
function SortablePlaylistItem({ video, index, removeFromPlaylist }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: video.video,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="playlist-item"
    >
      <button
        className="playlist-drag-handle"
        {...attributes}
        {...listeners}
        title="Перетащить"
      >
        ⠿
      </button>

      <Link
        to={`/watch/${video.id}`}
        className="playlist-item-link"
      >
        <img src={video.thumbnail} alt={video.title} />

        <div className="playlist-item-info">
          <span className="playlist-item-title">{video.title}</span>
          <span className="playlist-item-duration">{video.duration}</span>
        </div>
      </Link>

      <button
        className="playlist-remove-button"
        onClick={() => removeFromPlaylist(video.video)}
        title="Удалить из плейлиста"
      >
        ×
      </button>
    </div>
  );
}

export default SortablePlaylistItem;