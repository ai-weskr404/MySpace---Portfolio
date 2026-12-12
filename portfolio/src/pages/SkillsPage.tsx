import { interests, profile } from "../data/profile";

export default function SkillsPage() {
  return (
    <section className="box-blue" id="skills">
      <div className="box-blue-header">{profile.shortName}'s Skills</div>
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
  );
}
