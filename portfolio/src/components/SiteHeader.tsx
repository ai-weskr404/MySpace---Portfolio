import { profile } from "../data/profile";

export default function SiteHeader() {
  return (
    <header className="top-header">
      <div className="logo">
        MySpace.com
        <span>a place for my projects</span>
      </div>

      <form className="search-bar" onSubmit={(event) => event.preventDefault()}>
        <label className="sr-only" htmlFor="portfolio-search">
          Search portfolio
        </label>
        <input id="portfolio-search" type="search" placeholder="Search projects..." />
        <button type="submit">Search</button>
      </form>

      <span className="sr-only">Portfolio of {profile.name}</span>
    </header>
  );
}