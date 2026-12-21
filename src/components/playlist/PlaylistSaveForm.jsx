function PlaylistSaveForm({
  playlistName,
  setPlaylistName,
  savePlaylist,
  playlistVideos,
}) {
  return (
    <form
      className="playlist-save-form"
      onSubmit={(event) => {
        event.preventDefault();
        savePlaylist();
      }}
    >
      <input
        type="text"
        value={playlistName}
        onChange={(event) => setPlaylistName(event.target.value)}
        placeholder="Название плейлиста"
      />

      <button
        type="submit"
        disabled={!playlistName.trim() || playlistVideos.length === 0}
      >
        Сохранить
      </button>
    </form>
  );
}

export default PlaylistSaveForm;