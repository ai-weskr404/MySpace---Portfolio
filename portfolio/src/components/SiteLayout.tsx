import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteNavigation from "./SiteNavigation";
import SiteFooter from "./SiteFooter";

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <div className="container">
        <SiteHeader />
        <SiteNavigation />

        <div className="route-content">
          <Outlet />
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}