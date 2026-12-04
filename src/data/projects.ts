import type { ImageMetadata } from "astro";
import ai1 from "../assets/images/ai1.png";
import ai3 from "../assets/images/ai3.png";
import lando from "../assets/images/lando.png";
import nascar from "../assets/images/nascar.jpg";
import flask from "../assets/images/flask.png";
import food from "../assets/images/food.jpg";

export type Project = {
  title: string;
  summary: string;
  image: ImageMetadata;
  alt: string;
  tags: string[];
  href?: string; // leave empty to show "Coming soon"
};

// Filter buttons are generated from the tags used below.
export const projects: Project[] = [
  {
    title: "Facial Emotion Detection Neural Net",
    summary: "CNN model trained to detect happy, sad, neutral, and surprise emotions.",
    image: ai1,
    alt: "Grid of facial expression samples from the emotion detection dataset",
    tags: ["Python", "AI", "Machine Learning"],
    href: "https://github.com/tim-newbold/mit_cnn",
  },
  {
    title: "Street Housing Neural Net",
    summary:
      "Deep learning project classifying digits from natural street-level images using both Artificial and Convolutional Neural Networks.",
    image: ai3,
    alt: "House number digits from the SVHN dataset",
    tags: ["Python", "AI", "Machine Learning"],
    href: "https://github.com/tim-newbold/mit_elective",
  },
  {
    title: "Formula One Result Prediction",
    summary: "Formula One race outcome prediction using AI.",
    image: lando,
    alt: "Formula One car on track",
    tags: ["Python", "Machine Learning", "AI", "Power BI", "SQL"],
    href: "https://github.com/tim-newbold/formula-one",
  },
  {
    title: "NASCAR Result Forecasting",
    summary: "NASCAR race outcome prediction using AI.",
    image: nascar,
    alt: "NASCAR race cars",
    tags: ["Python", "Machine Learning", "AI", "SQL"],
  },
  {
    title: "My Personal Site",
    summary: "The portfolio site you are visiting! Originally Flask, now rebuilt with Astro and a WebGL hero.",
    image: flask,
    alt: "Flask logo",
    tags: ["Python", "Flask", "JavaScript", "HTML", "CSS"],
    href: "https://github.com/tim-newbold/tim",
  },
  {
    title: "FoodHub Order Analysis",
    summary: "Data analysis: EDA and business insights.",
    image: food,
    alt: "Food delivery order",
    tags: ["Python", "EDA", "PCA"],
    href: "https://github.com/tim-newbold/mit_food_hub",
  },
];
