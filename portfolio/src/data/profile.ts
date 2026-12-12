import addIcon from "famfamfam-silk/dist/png/add.png";
import favoriteIcon from "famfamfam-silk/dist/png/award_star_add.png";
import messageIcon from "famfamfam-silk/dist/png/comment.png";
import forwardIcon from "famfamfam-silk/dist/png/arrow_right.png";
import instantMessageIcon from "famfamfam-silk/dist/png/email.png";
import blockIcon from "famfamfam-silk/dist/png/exclamation.png";
import groupIcon from "famfamfam-silk/dist/png/group_add.png";
import reportIcon from "famfamfam-silk/dist/png/flag_red.png";

export type ContactAction = {
  icon: string;
  label: string;
  href: string;
  external?: boolean;
};

const email = "rfnadales@fit.edu.ph";

const emailSubject = encodeURIComponent(
  "EAGER TO CONNECT AND INQUIRE - SOFTWARE ENGINEERING INTERNSHIP INQUIRY",
);

const emailBody = encodeURIComponent(
  "Hello Russel,\n\nI would like to discuss a software engineering internship opportunity with you.\n\nBest regards,",
);

export const profile = {
  name: "Russel Rome Felicano Nadales",
  shortName: "Russel Rome Nadales",
  title: "BS Computer Science - Software Engineering",
  school: "FEU Institute of Technology",
  location: "Manila, Philippines",
  tagline: "We'll carry on.",
  availability: "OPEN TO INTERNSHIP",
  portfolioUrl: "your-portfolio.vercel.app",
};

export const contactActions = [
  { icon: addIcon, label: "View LinkedIn", href: "https://www.linkedin.com/in/russel-rome-nadales-a15940381/", external: true,},
  { icon: favoriteIcon, label: "View GitHub", href: "#projects" },
  { icon: messageIcon, label: "Send Email", href: 'mailto:${email}?subject=?{emailSubject}&body=${emailBody}',},
  { icon: forwardIcon, label: "Share Portfolio", href: "#contact" },
  { icon: instantMessageIcon, label: "Download Resume", href: "/assets/[RESUME] - RUSSEL ROME NADALES.pdf" },
  { icon: blockIcon, label: "Block User", href: "https://github.com/ai-weskr404", external: true,},
  { icon: groupIcon, label: "View Projects", href: "#projects" },
  { icon: reportIcon, label: "Contact Details", href: "#contact" },
];

export const interests = [
  {
    label: "Technical Focus",
    value: "Software engineering, front-end development, project management, and AI-assisted development.",
  },
  {
    label: "Tools",
    value: "Python, C++, Java, TypeScript, React, Git, GitHub, and modern development workflows.",
  },
  {
    label: "Design",
    value: "Retro interfaces, accessible layouts, responsive design, and practical user experiences.",
  },
  {
    label: "Interests",
    value: "Pop punk, alternative rock, lo-fi music, software craftsmanship, and continuous learning.",
  },
];