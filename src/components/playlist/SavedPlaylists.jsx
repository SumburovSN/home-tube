function SavedPlaylists({ savedPlaylists, loadPlaylist }) {
  if (savedPlaylists.length === 0) {
    return null;
  }

  return (
    <div className="saved-playlists">
      <h3>Сохранённые плейлисты</h3>

      <div className="saved-playlists-list">
        {savedPlaylists.map((playlist) => (
          <button
            key={playlist.id}
            className="saved-playlist-button"
            onClick={() => loadPlaylist(playlist)}
          >
            {playlist.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SavedPlaylists;