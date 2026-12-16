import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Oghuz",
  lastName: "Hasanli",
  name: `Oghuz Hasanli`,
  role: "AI & Machine Learning Engineer | Computer Vision | Multimodal AI",
  avatar: "/images/oghuz.jpg",
  email: "oguzhsnli2@gmail.com",
  location: "Asia/Baku", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Azerbaijani (Native)", "English (Upper-Intermediate)", "Turkish (Fluent)"], // optional: Leave the array empty if you don't want to display languages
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
  title: `${person.name} | AI & Machine Learning Engineer`,
  description: `Explore ${person.name}'s work in computer vision, geospatial AI, multimodal learning, and retrieval-augmented generation.`,
  headline: <>AI &amp; Machine Learning Engineer</>,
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
      I&apos;m Oghuz Hasanli. I build and evaluate models for computer vision and multimodal AI,
      and develop applications that use retrieval-augmented generation.
    </>
  ),
};
const locationLabel = person.location === "Asia/Baku" ? "Baku, Azerbaijan" : person.location;
const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, an AI and machine learning engineer based in ${locationLabel}, and explore his experience, education, and technical skills.`,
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
        My work spans satellite image segmentation, land-cover change analysis, and collaborative
        research on how text and images describe crises. I also built a PDF question-answering
        application that lets readers trace generated answers back to source pages.
        <br />
        <br />I studied Process Automation Engineering and am continuing my training at AI Academy.
        Across my projects, I focus on developing models, comparing approaches, and evaluating where
        they work and where they fail.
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
        description: <>April 2026–present · Baku, Azerbaijan</>,
      },
      {
        name: "Baku Higher Oil School",
        description: (
          <>
            BSc in Process Automation Engineering · September 2021–May 2026 · GPA 88.3/100
          </>
        ),
      },
      {
        name: "Code Next Academy — Technest Scholarship",
        description: <>Data Science &amp; Machine Learning · June 2024–January 2025</>,
      },
    ],
  },
  credentials: {
    title: "Awards & certifications",
    items: [
      {
        title: "Best AI Model Award — 9th Earth Remote Sensing Competition, Azercosmos (2026)",
        links: [
          {
            label: "Azercosmos certificate",
            href: "https://drive.google.com/file/d/1twZYZ-WdKjlmM84IqiFS14Z4atHzCLjN/view?usp=sharing",
          },
        ],
      },
      {
        title: "Data Science & Machine Learning Training — Code Next Academy / Technest Azerbaijan",
        links: [
          {
            label: "Code Next certificate",
            href: "https://drive.google.com/file/d/1iV3PVOkGxQzIDH-sqqgkS5d0-0ZexjgS/view",
          },
          {
            label: "Technest certificate",
            href: "https://drive.google.com/file/d/1e10Dtx4Ze8W3JYopzWLH-5VmAukR5IYs/view",
          },
        ],
      },
      {
        title: "Data Science Internship — QSS Analytics",
        links: [
          {
            label: "QSS Analytics certificate",
            href: "https://drive.google.com/file/d/1KTeDPInsJXja_P-j4W5sKDHK49WMt7kQ/view?usp=sharing",
          },
        ],
      },
      {
        title: "AI & ML: From Basics to Neural Networks — Coursera",
        links: [
          {
            label: "Coursera certificate",
            href: "https://coursera.org/share/34aa1f2ff8dbe52376832fb432e637b7",
          },
        ],
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Programming & Data",
        description: <>Python, SQL, NumPy, pandas, Matplotlib, and Seaborn.</>,
      },
      {
        title: "Machine Learning",
        description: (
          <>
            Supervised and unsupervised learning, feature engineering, ensembles, calibration,
            and model evaluation. scikit-learn, XGBoost, LightGBM, CatBoost, and Optuna.
          </>
        ),
      },
      {
        title: "Deep Learning & Computer Vision",
        description: (
          <>
            CNNs, transfer learning, mixed precision, image classification, semantic segmentation,
            augmentation, tiled inference, and model ensembling. PyTorch, TorchVision, TensorFlow,
            Keras, U-Net, U-Net++, EfficientNet, Albumentations, and Segmentation Models PyTorch.
          </>
        ),
      },
      {
        title: "Geospatial AI",
        description: (
          <>
            Sentinel-2 multispectral imagery, elevation models, ESA WorldCover, NDVI and NDWI,
            land-cover mapping, and change detection. Rasterio and Google Earth Engine.
          </>
        ),
      },
      {
        title: "NLP, Multimodal AI & RAG",
        description: (
          <>
            Attention, BERT, CLIP, tokenization, embeddings, and text–image learning. Hugging Face
            Transformers, Sentence Transformers, semantic retrieval and reranking, ChromaDB,
            and Gemini API integration.
          </>
        ),
      },
      {
        title: "Software Engineering",
        description: (
          <>
            FastAPI, REST APIs, Pydantic, PostgreSQL, SQLAlchemy, Git, Docker Compose, Streamlit,
            and automated testing with pytest.
          </>
        ),
      },
      {
        title: "Coursework Foundations",
        description: (
          <>
            RNNs (LSTM, GRU), GPT, ResNet, ViT, object detection and instance segmentation
            (YOLO, Faster R-CNN, Mask R-CNN, mAP), self-supervised learning, and domain adaptation.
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
  description: `Case studies by ${person.name} covering satellite image segmentation, geospatial change analysis, multimodal crisis research, and PDF question answering.`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // Featured projects appear on the home page. Work lists all projects.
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
