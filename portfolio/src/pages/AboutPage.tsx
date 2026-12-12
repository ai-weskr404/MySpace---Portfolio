import { profile } from "../data/profile";

export default function AboutPage() {
  return (
    <section className="box-orange" id="about">
      <div className="box-orange-header">{profile.shortName}'s Blurbs</div>
      <div className="blurb-content">
        <div className="blurb-subhead">About me:</div>
        <p>
          I am a Computer Science student specializing in Software Engineering at FEU
          Institute of Technology.
        </p>
      </div>
    </section>
  );
}
