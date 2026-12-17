import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Header from './components/Header';

import HomePage from './pages/HomePage';
import WatchPage from './pages/WatchPage';
import PlaylistPage from './pages/PlaylistPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Header />

        <div className="layout">

          <Routes>

            <Route
              path="/"
              element={<HomePage />}
            />

            <Route
              path="/watch/:id"
              element={<WatchPage />}
            />

            <Route
              path="/playlist"
              element={<PlaylistPage />}
            />

          </Routes>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;