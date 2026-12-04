import type { ImageMetadata } from "astro";
import ai1 from "../assets/images/ai1.png";
import lando from "../assets/images/lando.png";

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  href?: string; // leave empty to show "Code coming soon"
  // Featured projects render as case studies. Fill in `result` with a headline metric when you have one.
  featured?: {
    image: ImageMetadata;
    alt: string;
    problem: string;
    approach: string;
    result?: string;
  };
};

export const projects: Project[] = [
  {
    title: "Formula One Result Prediction",
    summary: "Formula One race outcome prediction using AI.",
    stack: ["Python", "SQL", "Machine Learning", "Power BI"],
    href: "https://github.com/tim-newbold/formula-one",
    featured: {
      image: lando,
      alt: "Formula One car on track",
      // DRAFT copy inferred from the stack: Tim to confirm.
      problem: "Predict how a Formula One race will finish before the lights go out.",
      approach: "Historical race data modeled in SQL, a machine learning model in Python, and the predictions explored in a Power BI dashboard.",
    },
  },
  {
    title: "Facial Emotion Detection Neural Net",
    summary: "CNN model trained to detect happy, sad, neutral, and surprise emotions.",
    stack: ["Python", "CNN", "Deep learning"],
    href: "https://github.com/tim-newbold/mit_cnn",
    featured: {
      image: ai1,
      alt: "Illustration of a human face formed from circuit lines",
      problem: "Classify a face as happy, sad, neutral, or surprised from a single image.",
      approach: "A convolutional neural network trained on labeled facial expression images, built during MIT's Applied Data Science Program.",
    },
  },
  {
    title: "Street Housing Neural Net",
    summary:
      "Classifies digits from natural street-level images using both Artificial and Convolutional Neural Networks.",
    stack: ["Python", "ANN", "CNN"],
    href: "https://github.com/tim-newbold/mit_elective",
  },
  {
    title: "NASCAR Result Forecasting",
    summary: "NASCAR race outcome prediction using AI.",
    stack: ["Python", "SQL", "Machine Learning"],
  },
  {
    title: "FoodHub Order Analysis",
    summary: "Exploratory data analysis and business insights from food delivery orders.",
    stack: ["Python", "EDA", "PCA"],
    href: "https://github.com/tim-newbold/mit_food_hub",
  },
];
