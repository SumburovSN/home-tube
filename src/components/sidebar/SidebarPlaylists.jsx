import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SidebarPlaylists() {
  const navigate = useNavigate();

  const [playlists, setPlaylists] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('hometube-playlists')
      ) || [];
    } catch {
      return [];
    }
  });

  const [isExpanded, setIsExpanded] = useState(false);

  // Обновление списка плейлистов
  useEffect(() => {
    const updatePlaylists = () => {
      try {
        setPlaylists(
          JSON.parse(
            localStorage.getItem('hometube-playlists')
          ) || []
        );
      } catch {
        setPlaylists([]);
      }
    };

    window.addEventListener('storage', updatePlaylists);
    window.addEventListener(
      'hometube-playlists-updated',
      updatePlaylists
    );

    return () => {
      window.removeEventListener('storage', updatePlaylists);
      window.removeEventListener(
        'hometube-playlists-updated',
        updatePlaylists
      );
    };
  }, []);

  // Воспроизведение плейлиста
  const handlePlaylistClick = (playlist) => {
    if (!playlist.videos || playlist.videos.length === 0) {
      return;
    }

    navigate(`/watch/${playlist.videos[0].id}`, {
      state: {
        playlist: playlist.videos,
        playlistName: playlist.name,
      },
    });
  };

  // Редактирование плейлиста
  const handleEditPlaylist = (event, playlist) => {
    event.stopPropagation();

    navigate(
      `/playlist?edit=${encodeURIComponent(playlist.id)}`
    );
  };

  return (
    <>
      <div className="menu-title">
        ПЛЕЙЛИСТЫ
      </div>

      <button
        className="menu-item level-0"
        onClick={() => setIsExpanded(current => !current)}
      >
        <span className="menu-icon">📋</span>

        <span className="menu-label">
          Мои плейлисты
        </span>

        <span className="menu-arrow">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>

      {isExpanded && (
        <div className="submenu">
          {playlists.map((playlist) => (
            <div
              className="playlist-menu-item"
              key={playlist.id}
            >
              <button
                className="menu-item level-1 playlist-menu-link"
                onClick={() => handlePlaylistClick(playlist)}
                title={playlist.name}
              >
                <span className="menu-icon">📺</span>

                <span className="menu-label">
                  {playlist.name}
                </span>
              </button>

              <button
                className="playlist-edit-button"
                onClick={(event) =>
                  handleEditPlaylist(event, playlist)
                }
                title="Редактировать плейлист"
              >
                ✎
              </button>
            </div>
          ))}

          <button
            className="menu-item level-1 playlist-new-button"
            onClick={() => navigate('/playlist')}
          >
            <span className="menu-icon">➕</span>

            <span className="menu-label">
              Новый плейлист
            </span>
          </button>
        </div>
      )}
    </>
  );
}

export default SidebarPlaylists;