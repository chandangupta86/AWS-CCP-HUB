import { GLOBAL } from "./theme/tokens";
import { useNavigation } from "./hooks/useNavigation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ExamDetailsPage from "./pages/ExamDetailsPage";
import ExamGuidePage from "./pages/ExamGuidePage";
import CheatSheetPage from "./pages/CheatSheetPage";
import PracticePage from "./pages/PracticePage";
import ExamTipsPage from "./pages/ExamTipsPage";
import TimelinePage from "./pages/TimelinePage";
import ResourcesPage from "./pages/ResourcesPage";
import { M } from "./theme/tokens";

const PAGES = {
  "home": (navigate) => <HomePage navigate={navigate} />,
  "exam-details": () => <ExamDetailsPage />,
  "exam-guide": () => <ExamGuidePage />,
  "cheat-sheet": () => <CheatSheetPage />,
  "practice": () => <PracticePage />,
  "exam-tips": () => <ExamTipsPage />,
  "timeline": () => <TimelinePage />,
  "resources": () => <ResourcesPage />,
};

export default function App() {
  const { page, navigate, topRef } = useNavigation();

  return (
    <>
      <style>{GLOBAL}</style>
      <div ref={topRef} style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: M.bg }}>
        <Navbar page={page} navigate={navigate} />
        <main style={{ flex: 1 }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 64px" }}>
            {PAGES[page]?.(navigate)}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
