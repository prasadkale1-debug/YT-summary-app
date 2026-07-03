import { HashRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './state/store';
import { BottomNav } from './components/BottomNav';
import { UpNext } from './pages/UpNext';
import { Discover } from './pages/Discover';
import { ShowDetail } from './pages/ShowDetail';
import { Calendar } from './pages/Calendar';
import { Stats } from './pages/Stats';
import { Profile } from './pages/Profile';

function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="mx-auto min-h-screen max-w-lg pb-20">
          <Routes>
            <Route path="/" element={<UpNext />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/show/:showId" element={<ShowDetail />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        <BottomNav />
      </HashRouter>
    </StoreProvider>
  );
}

export default App;
