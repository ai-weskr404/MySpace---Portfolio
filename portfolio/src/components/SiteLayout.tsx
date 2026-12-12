import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteNavigation from "./SiteNavigation";
import ProfileSidebar from "./ProfileSidebar";

export default function SiteLayout() {
  return (
    <div className="container">
      <SiteHeader />
      <SiteNavigation />

      <main className="profile-grid">
        <ProfileSidebar />

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}