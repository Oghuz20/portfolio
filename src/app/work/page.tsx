import { PageAccess } from "@/components/PageAccess";
import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { Suspense } from "react";
import GitHubRepoCards from "@/components/GitHubRepoCards";

export async function generateMetadata() {
  return {
    ...Meta.generate({
      title: work.title,
      description: work.description,
      baseURL: baseURL,
      image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
      path: work.path,
    }),
    alternates: { canonical: new URL("/work", baseURL).toString() },
  };
}

export default function Work() {
  return (
    <PageAccess path={"/work"}>
      <Column maxWidth="m" paddingTop="24">
        <Schema
          as="webPage"
          baseURL={baseURL}
          path={work.path}
          title={work.title}
          description={work.description}
          image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
          author={{
            name: person.name,
            url: `${baseURL}${about.path}`,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <Heading marginBottom="l" variant="heading-strong-xl" align="center">
          {work.title}
        </Heading>
        <Projects featured />
        <Heading as="h2" marginBottom="l" variant="heading-strong-xl" align="center">
          Additional projects
        </Heading>
        <Projects featured={false} />
        <Suspense
          fallback={
            <a href="https://github.com/Oghuz20?tab=repositories">Browse GitHub repositories</a>
          }
        >
          <GitHubRepoCards />
        </Suspense>
      </Column>
    </PageAccess>
  );
}
