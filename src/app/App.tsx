import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { MusicPlayer } from "./components/layout/MusicPlayer";
import { HomePage } from "./pages/Home";
import { AboutPage } from "./pages/About";
import { MusicPage } from "./pages/Music";
import { VideosPage } from "./pages/Videos";
import { EventsPage } from "./pages/Events";
import { PressPage } from "./pages/Press";
import { ContactPage } from "./pages/Contact";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-cream flex flex-col">
      <Navbar />
      <main className="flex-1 pb-24">{children}</main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/press" element={<PressPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
