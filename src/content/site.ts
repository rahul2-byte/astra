export const site = {
  name: "Rahul Singh",
  title: "Applied AI / Machine Learning Engineer",
  summary:
    "Portfolio of Rahul Singh, a machine learning engineer at Intangles in Pune, India. 4+ years of production vehicle analytics and LLM tools, plus six AI projects you can try.",
  location: "Pune, India",
  github: "https://github.com/rahul2-byte",
  linkedin: "https://www.linkedin.com/in/-rahul-singh22/",
  email: "rahulchand4299@gmail.com",
  resume: "/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf",
  role: "Applied AI / Machine Learning Engineer at Intangles",
  intro:
    "I’m a machine learning engineer at Intangles in Pune, India. I build models that work on data from 150,000 vehicles, and an LLM tool that suggests vehicle tags to our team. In my own time I build AI agents and test how far they can be trusted.",
};

/** A profile address the way people write it. */
export const displayUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

export const contactLinks = [
  { id: "email", label: "Email", href: `mailto:${site.email}`, text: site.email },
  { id: "github", label: "GitHub", href: site.github, text: displayUrl(site.github) },
  { id: "linkedin", label: "LinkedIn", href: site.linkedin, text: displayUrl(site.linkedin) },
] as const;

export const education = {
  school: "Government Polytechnic Kashipur",
  degree: "Diploma in Computer Science and Engineering",
  place: "Uttarakhand, India",
  dates: "Jul 2018 – Sep 2021",
  startDate: "2018-07",
  endDate: "2021-09",
};

export const navItems = [
  { label: "Work", href: "/#experience", number: "01" },
  { label: "Projects", href: "/#projects", number: "02" },
  { label: "Skills", href: "/#skills", number: "03" },
  { label: "Resume", href: "/#resume", number: "04" },
  { label: "Contact", href: "/#contact", number: "05" },
];
