import { getPosts, sortPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  featured?: boolean;
}

export function Projects({ range, exclude, featured }: ProjectsProps) {
  const allProjects = getPosts(["src", "app", "work", "projects"]).filter(
    (post) =>
      !exclude?.includes(post.slug) && (featured === undefined || post.metadata.featured === featured),
  );

  const sortedProjects = sortPosts(allProjects);

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link}
          demo={post.metadata.demo}
          imageAlt={post.metadata.imageAlt}
          imageCaption={post.metadata.imageCaption}
          aspectRatio={post.metadata.aspectRatio}
          technologies={post.metadata.technologies}
        />
      ))}
    </Column>
  );
}
