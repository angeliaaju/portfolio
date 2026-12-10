export const profile = {
  name: "Angelia Aju Mathai",
  email: "angeliaaju.mathai@gmail.com",
  github: "https://github.com/angeliaaju",
  linkedin: "https://www.linkedin.com/in/angelia-mathai-5a2a62308/",
  graduation: "August 2027",
  institution: "National Institute of Technology Calicut",
  degree: "B.Tech — Electronics and Communication Engineering",
  cgpa: "9.49/10",
  minor: "9.75/10",
  headline: "Research-minded engineering. Systems built with intent.",
  intro: "I am an Electronics and Communication Engineering undergraduate at NIT Calicut, working at the intersection of intelligent decision-making, machine learning and dependable software systems."
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
export const cvPath = "/Angelia-Aju-Mathai-CV.pdf";

// Research interests, taken from the profile text.
export const interests = [
  "Partially observable decision-making",
  "Multi-agent planning",
  "Model behaviour under composed transformations",
  "Generative models for medical imaging",
  "IoT and distributed software systems"
];

// Optional sections. Hidden until you set show: true and fill in the items.
export const optional = {
  publications: { show: false, items: [] as { title: string; venue: string; year: string; url?: string }[] },
  statement: { show: false, url: "" },
  recommenders: { show: false, items: [] as { name: string; role: string }[] }
};
