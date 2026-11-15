import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";

type Team = { name: string; role: string; avatar: string; linkedIn: string };
export type Metadata = {
  title: string;
  subtitle: string;
  publishedAt?: string;
  summary: string;
  image: string;
  images: string[];
  imageAlt: string;
  imageCaption: string;
  aspectRatio: string;
  tag: string;
  team: Team[];
  link: string;
  demo: string;
  featured: boolean;
  featuredOrder?: number;
  technologies: string[];
};

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validDate(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isFinite(value.getTime())) return undefined;
  const date = value instanceof Date ? value.toISOString() : text(value);
  return date && Number.isFinite(Date.parse(date)) ? date : undefined;
}

export function normalizeMetadata(data: Record<string, unknown>): Metadata {
  const images = Array.isArray(data.images) ? data.images.map(text).filter(Boolean) : [];
  const image = text(data.image) || images[0] || "";
  const team = Array.isArray(data.team)
    ? data.team.filter(
        (member): member is Team =>
          Boolean(member) &&
          typeof member === "object" &&
          ["name", "role", "avatar", "linkedIn"].every((key) => typeof member[key] === "string"),
      )
    : [];
  return {
    title: text(data.title),
    subtitle: text(data.subtitle),
    publishedAt: validDate(data.publishedAt) || validDate(data.date),
    summary: text(data.summary) || text(data.description),
    image,
    images: images.length ? images : image ? [image] : [],
    imageAlt: text(data.imageAlt) || text(data.title),
    imageCaption: text(data.imageCaption),
    aspectRatio: text(data.aspectRatio) || "16 / 9",
    tag:
      text(data.tag) ||
      (Array.isArray(data.tags) ? data.tags.map(text).filter(Boolean).join(" · ") : ""),
    team,
    link: text(data.link),
    demo: text(data.demo),
    featured: data.featured === true,
    featuredOrder:
      typeof data.featuredOrder === "number" &&
      Number.isInteger(data.featuredOrder) &&
      data.featuredOrder >= 0
        ? data.featuredOrder
        : undefined,
    technologies: Array.isArray(data.technologies)
      ? data.technologies.map(text).filter(Boolean)
      : [],
  };
}

export function sortPosts<T extends { slug: string; metadata: Metadata }>(posts: T[]): T[] {
  return [...posts].sort(
    (a, b) =>
      Number(b.metadata.featured) - Number(a.metadata.featured) ||
      (a.metadata.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.metadata.featuredOrder ?? Number.MAX_SAFE_INTEGER) ||
      (Date.parse(b.metadata.publishedAt || "") || 0) -
        (Date.parse(a.metadata.publishedAt || "") || 0) ||
      a.slug.localeCompare(b.slug),
  );
}

export function getPosts(customPath = ["", "", "", ""]) {
  const dir = path.join(process.cwd(), ...customPath);
  if (!fs.existsSync(dir)) notFound();
  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
      return { metadata: normalizeMetadata(data), slug: path.basename(file, ".mdx"), content };
    });
}
