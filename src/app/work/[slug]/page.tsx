import { PageAccess } from "@/components/PageAccess";
import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import {
  Meta,
  Schema,
  AvatarGroup,
  Button,
  Column,
  Flex,
  Heading,
  Media,
  Text,
  SmartLink,
  Row,
  Avatar,
  Line,
} from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { Metadata } from "next";
import { Projects } from "@/components/work/Projects";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  let post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return {
    ...Meta.generate({
      title: post.metadata.title,
      description: post.metadata.summary,
      baseURL: baseURL,
      image:
        post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
      path: `${work.path}/${post.slug}`,
    }),
    alternates: { canonical: new URL(`${work.path}/${post.slug}`, baseURL).toString() },
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];

  return (
    <PageAccess path={`${work.path}/${post.slug}`}>
      <Column as="section" maxWidth="m" horizontal="center" gap="l">
        <Schema
          as="blogPosting"
          baseURL={baseURL}
          path={`${work.path}/${post.slug}`}
          title={post.metadata.title}
          description={post.metadata.summary}
          datePublished={post.metadata.publishedAt}
          dateModified={post.metadata.publishedAt}
          image={
            post.metadata.image ||
            `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
          }
          author={{
            name: person.name,
            url: `${baseURL}${about.path}`,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <Column maxWidth="s" gap="16" horizontal="center" align="center">
          <SmartLink href="/work">
            <Text variant="label-strong-m">Projects</Text>
          </SmartLink>
          {(post.metadata.tag || post.metadata.publishedAt) && (
            <Text variant="body-default-xs" onBackground="neutral-weak">
              {[post.metadata.tag, post.metadata.publishedAt && formatDate(post.metadata.publishedAt)]
                .filter(Boolean)
                .join(" · ")}
            </Text>
          )}
          <Heading as="h1" wrap="balance" variant="display-strong-m">
            {post.metadata.title}
          </Heading>
        </Column>
        <Row marginBottom="32" horizontal="center">
          <Row gap="16" vertical="center">
            {post.metadata.team && <AvatarGroup reverse avatars={avatars} size="s" />}
            <Text variant="label-default-m" onBackground="brand-weak">
              {post.metadata.team?.map((member, idx) => (
                <span key={idx}>
                  {idx > 0 && (
                    <Text as="span" onBackground="neutral-weak">
                      ,{" "}
                    </Text>
                  )}
                  <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
                </span>
              ))}
            </Text>
          </Row>
        </Row>
        {post.metadata.images.length > 0 && (
          <Media
            priority
            aspectRatio={post.metadata.aspectRatio}
            objectFit="contain"
            radius="m"
            alt={post.metadata.imageAlt}
            src={post.metadata.images[0]}
          />
        )}
        {post.metadata.imageCaption && (
          <Text variant="body-default-xs" onBackground="neutral-weak">
            {post.metadata.imageCaption}
          </Text>
        )}
        <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
          <CustomMDX source={post.content} />
        </Column>
        <Column fillWidth gap="40" horizontal="center" marginTop="40">
          <Line maxWidth="40" />
          <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
            Related projects
          </Heading>
          <Projects exclude={[post.slug]} range={[1]} />
        </Column>
        <ScrollToHash />
      </Column>
    </PageAccess>
  );
}
