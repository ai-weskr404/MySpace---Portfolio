import SiteHeader from "./components/SiteHeader";
import SiteNavigation from "./components/SiteNavigation";
import ProfileSidebar from "./components/ProfileSidebar";
import PortfolioMain from "./components/PortfolioMain";
import "./styles/style.css";

export default function App() {
  return (
    <div className="container">
      <SiteHeader />
      <SiteNavigation />

      <main className="profile-grid">
        <ProfileSidebar />
        <PortfolioMain />
      </main>

      <footer className="page-footer">
        © {new Date().getFullYear()} Russel Rome Felicano Nadales. Built with React, TypeScript, and CSS.
      </footer>
    </div>
  );
}