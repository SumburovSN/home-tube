
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

import VideoCard from '../VideoCard';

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

export default DraggableVideoCard;
