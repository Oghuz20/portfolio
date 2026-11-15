import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Oghuz",
  lastName: "Hasanli",
  name: `Oghuz Hasanli`,
  role: "AI & Machine Learning Engineer",
  avatar: "/images/oghuz.jpg",
  email: "oguzhsnli2@gmail.com",
  location: "Asia/Baku", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English (Upper-Intermediate)", "Azerbaijani (Proficiency)", "Turkish (Proficiency)"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}&apos;s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Oghuz20",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/oghuzhasanli",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/_o_hasanli/",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/oghuz.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Computer vision, deep learning, and RAG projects by ${person.name}, ${person.role}.`,
  headline: <>Building intelligent systems with AI & Machine Learning</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Explore</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          projects
        </Text>
      </Row>
    ),
    href: "/work",
  },
  subline: (
    <>
      I&apos;m Oghuz, an AI & Machine Learning Engineer based in Baku, building practical
      applications with computer vision, deep learning, and retrieval-augmented generation.
    </>
  ),
};
const locationLabel = person.location === "Asia/Baku" ? "Baku, Azerbaijan" : person.location;
const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${locationLabel}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I&apos;m Oghuz, an AI & Machine Learning Engineer with an engineering background and
        hands-on experience developing computer vision, deep learning, and RAG applications. I work
        with Python, PyTorch, TensorFlow, and model evaluation to build practical AI systems.
        <br />
        <br />I completed a Data Science Internship at QSS Analytics and mentored beginner Python
        students at Data Science Academy. I graduated from Baku Higher Oil School in May 2026 and am
        continuing my AI engineering and software development studies at AI Academy.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "QSS Analytics",
        timeframe: "May 2025 – August 2025",
        role: "Data Science Intern",
        achievements: [
          <>
            Processed and analyzed real-world datasets using Python, Pandas, and SQL, including data
            cleaning, preprocessing, and transformation.
          </>,
          <>
            Performed feature engineering and developed and evaluated machine learning models with
            Scikit-learn. Collaborated on data-driven analytical tasks.
          </>,
        ],
        images: [],
      },
      {
        company: "Data Science Academy",
        timeframe: "June 2025 – August 2025",
        role: "Python Mentor",
        achievements: [
          <>
            Mentored beginner-level students in Python programming, helping them understand coding
            logic and debugging techniques.
          </>,
          <>
            Reviewed assignments and provided constructive feedback to improve problem-solving and
            analytical skills.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "AI Academy — AI Engineering Program",
        description: (
          <>
            April 2026–present, Baku. Completed foundational mathematics and software engineering
            modules, including OOP, FastAPI, REST APIs, and Docker. Currently developing practical
            projects while studying deep learning and NLP.
          </>
        ),
      },
      {
        name: "Baku Higher Oil School",
        description: (
          <>
            Bachelor&apos;s degree in Process Automation Engineering, September 2021–May 2026.
            Graduated May 2026 with a GPA of 88.3/100. Built a foundation in automation, control
            systems, analytical thinking, and engineering problem-solving.
          </>
        ),
      },
      {
        name: "Code Next — Technest Scholarship Program",
        description: (
          <>
            Data Science & Machine Learning Course, June 2024–January 2025. Practical work in
            Python, data preprocessing, machine learning model development, and performance
            evaluation.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Programming & Data",
        description: <>Python, SQL, Pandas, NumPy, Matplotlib, and Seaborn.</>,
      },
      {
        title: "Machine Learning",
        description: (
          <>
            Scikit-learn, XGBoost, LightGBM, CatBoost, feature engineering, model evaluation, and
            hyperparameter tuning.
          </>
        ),
      },
      {
        title: "Deep Learning & Computer Vision",
        description: (
          <>
            PyTorch, TensorFlow, Keras, CNNs, semantic segmentation, UNet++, transfer learning, and
            object detection.
          </>
        ),
      },
      {
        title: "Generative AI & RAG",
        description: (
          <>
            Retrieval-augmented generation, semantic search, Sentence Transformers, embeddings,
            ChromaDB, Gemini API, and PDF document processing.
          </>
        ),
      },
      {
        title: "Software & Deployment",
        description: (
          <>
            FastAPI, REST APIs, Pydantic, Git, Docker, Docker Compose, automated testing,
            PostgreSQL, and SQLAlchemy.
          </>
        ),
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about AI, Machine Learning & Engineering",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Computer vision, deep learning, and applied AI projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
