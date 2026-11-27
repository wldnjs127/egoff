import { Navigate, Route, Routes, useLocation } from "react-router";
import TeamPage from './pages/TeamPage'
import UniversePage from "./pages/UniversePage";
import ArchiveFilmsPage from "./pages/ArchiveFilmSPage.jsx";
import ArchiveFestivalsPage from "./pages/ArchiveFestivalsPage.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import FestivalDetailPage from "./pages/FestivalDetailPage.jsx";
import EgoffPage from "./pages/EgoffPage.jsx";
import BottomNav from "./components/BottomNav.jsx";
import HomePage from "./pages/HomePage.jsx";
import BoardComingSoon from "./pages/BoardComingSoon.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import PageTitle from "./components/PageTitle.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import ArchivePage from "./pages/ArchivePage.jsx";
import FilmDetailPage from './pages/FilmDetailPage.jsx';
import ContentsPage from './pages/ContentsPage.jsx';

function LegacyShopRedirect() {
  const { pathname, search, hash } = useLocation();
  return <Navigate replace to={`${pathname.replace(/^\/shop/, '/contents')}${search}${hash}`} />;
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      {!isHome && <SiteHeader />}
      <main className={isHome ? "home-content" : "page-content"}>
        {!isHome && (
            <div className="page-earth-background" aria-hidden="true">
              <img src="/images/earth.png" alt="" />
            </div>
        )}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/egoff" element={<EgoffPage />}>
            <Route index element={<FestivalDetailPage mode="current" />} />
            <Route path="identity" element={<UniversePage />} />
            <Route path="team" element={<TeamPage />} />
          </Route>
          <Route path="/archive" element={<ArchivePage />}>
            <Route index element={<ArchiveFestivalsPage />} />
            <Route path="films" element={<ArchiveFilmsPage />} />
            <Route path="films/:filmId" element={<FilmDetailPage />} />
            <Route path=":edition" element={<FestivalDetailPage />} />
          </Route>
          <Route path="/contents" element={<ContentsPage />} />
          <Route path="/contents/monthly-ghost" element={<ShopPage category="monthly" />} />
          <Route path="/contents/goods" element={<ShopPage category="goods" />} />
          <Route path="/shop" element={<LegacyShopRedirect />} />
          <Route path="/shop/monthly-ghost" element={<LegacyShopRedirect />} />
          <Route path="/shop/goods" element={<LegacyShopRedirect />} />
          <Route path="/board/*" element={<BoardComingSoon />} />
          <Route path="/calendar" element={<Navigate to="/" replace />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="*" element={<PageTitle title="페이지를 찾을 수 없습니다." />} />
        </Routes>
      </main>

      <BottomNav key={pathname} />
    </>
  );
}
