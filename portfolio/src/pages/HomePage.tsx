import ProfileSidebar from "../components/ProfileSidebar";
import PortfolioMain from "../components/PortfolioMain";

export default function HomePage() {
  return (
    <main className="profile-grid home-page">
      <ProfileSidebar />

      <section className="page-content">
        <PortfolioMain />
      </section>
    </main>
  );
}