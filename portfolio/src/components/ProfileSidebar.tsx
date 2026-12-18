import { interests, profile } from "../data/profile";
import ContactBox from "./ContactBox";
import MusicPlayer from "./MusicPlayer";

export default function ProfileSidebar() {
  return (
    <aside className="left-col">
      <h1 className="profile-name">{profile.shortName}</h1>

      <div className="basic-info">
        <img
          className="profile-pic"
          src="/assets/photos/profile.jpg"
          alt="Portrait of Russel Rome Nadales"
        />
        <div className="bio-details">
          <p>“{profile.tagline}”</p>
          <p>
            {profile.title}
            <br />
            {profile.school}
            <br />
            {profile.location}
          </p>
          <p className="profile-status">
            Currently seeking:
            <br />
            Software engineering internship
          </p>
          <div className="online-badge">{profile.availability}</div>
        </div>
      </div>

      <div className="media-links">
        View My: <a href="#projects">Projects</a> | <a href="/assets/[RESUME] - RUSSEL ROME NADALES.pdf">Resume</a>
      </div>

      <ContactBox />

      <div className="url-box">
        <strong>Portfolio URL:</strong>
        <br />
        {profile.portfolioUrl}
      </div>

      <MusicPlayer />

      <section className="box-blue" id="skills">
        <div className="box-blue-header">{profile.shortName}'s Interests</div>
        <table className="interests-table">
          <tbody>
            {interests.map((interest) => (
              <tr key={interest.label}>
                <td className="interest-label">{interest.label}</td>
                <td className="interest-value">{interest.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </aside>
  );
}