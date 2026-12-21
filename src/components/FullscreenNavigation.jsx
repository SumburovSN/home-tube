
import { getAdjacentVideos } from '../data/videoUtils';

function FullscreenNavigation({
  video,
  sequence,
  onVideoSelect,
  visible,
}) {
  const previousVideos = getAdjacentVideos(
    video,
    sequence,
    -1,
    3,
  );

  const nextVideos = getAdjacentVideos(
    video,
    sequence,
    1,
    3,
  );

  const renderThumbnails = (items, direction) => (
    <div className={`fullscreen-navigation-column ${direction}`}>
      {items.map((item) => (
        <button
          key={item.id}
          className="fullscreen-thumbnail"
          onClick={() => onVideoSelect(item)}
          title={item.title}
        >
          <img
            src={item.thumbnail}
            alt={item.title}
          />
          <span>{item.title}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className={`fullscreen-navigation ${visible ? 'visible' : ''}`}>
      {renderThumbnails(previousVideos, 'previous')}
      {renderThumbnails(nextVideos, 'next')}
    </div>
  );
}

export default FullscreenNavigation;
