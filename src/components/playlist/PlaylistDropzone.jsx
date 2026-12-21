import { useDroppable } from '@dnd-kit/core';

import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import PlaylistSaveForm from './PlaylistSaveForm';
import SavedPlaylists from './SavedPlaylists';
import SortablePlaylistItem from './SortablePlaylistItem';

function PlaylistDropzone({
  playlistVideos,
  removeFromPlaylist,
  playlistName,
  setPlaylistName,
  savePlaylist,
  savedPlaylists,
  loadPlaylist,
}) {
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

      <PlaylistSaveForm
        playlistName={playlistName}
        setPlaylistName={setPlaylistName}
        savePlaylist={savePlaylist}
        playlistVideos={playlistVideos}
      />

      <SavedPlaylists
        savedPlaylists={savedPlaylists}
        loadPlaylist={loadPlaylist}
      />

      {playlistVideos.length === 0 ? (
        <div className="playlist-empty">
          <div>📋</div>
          <p>
            Перетащите сюда видео из каталога,
            чтобы создать плейлист.
          </p>
        </div>
      ) : (
        <SortableContext
          items={playlistVideos.map(video => video.video)}
          strategy={verticalListSortingStrategy}
        >
          <div className="playlist-items">
            {playlistVideos.map((video, index) => (
              <SortablePlaylistItem
                key={video.video}
                video={video}
                index={index}
                removeFromPlaylist={removeFromPlaylist}
              />
            ))}
          </div>
        </SortableContext>
      )}
    </aside>
  );
}

export default PlaylistDropzone;