"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  Media,
  SmartLink,
  Text,
  Tag,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  demo?: string;
  imageAlt?: string;
  imageCaption?: string;
  aspectRatio?: string;
  technologies?: string[];
}

export function ProjectCard({
  href,
  priority,
  images = [],
  title,
  content,
  description,
  avatars = [],
  link,
  demo,
  imageAlt,
  imageCaption,
  aspectRatio = "16 / 9",
  technologies = [],
}: ProjectCardProps) {
  return (
    <Column fillWidth gap="m">
      {images.length === 1 && (
        <Media
          src={images[0]}
          alt={imageAlt || title}
          priority={priority}
          aspectRatio={aspectRatio}
          objectFit="contain"
          radius="m"
          sizes="(max-width: 960px) 100vw, 960px"
        />
      )}
      {images.length > 1 && (
        <Carousel
          sizes="(max-width: 960px) 100vw, 960px"
          items={images.map((image) => ({ slide: image, alt: imageAlt || title }))}
        />
      )}
      {images.length > 0 && imageCaption && (
        <Text variant="body-default-xs" onBackground="neutral-weak">
          {imageCaption}
        </Text>
      )}
      <Flex
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="l"
      >
        {title && (
          <Flex flex={5}>
            <Heading as="h2" wrap="balance" variant="heading-strong-xl">
              {title}
            </Heading>
          </Flex>
        )}
        <Column flex={7} gap="16">
          {avatars.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
          {description && (
            <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
              {description}
            </Text>
          )}
          {technologies.length > 0 && (
            <Flex gap="8" wrap aria-label="Project technologies">
              {technologies.map((technology) => (
                <Tag key={technology} size="s">
                  {technology}
                </Tag>
              ))}
            </Flex>
          )}
          <Flex gap="24" wrap>
            {content.trim() && (
              <SmartLink suffixIcon="arrowRight" href={href}>
                Read case study
              </SmartLink>
            )}
            {link && (
              <SmartLink
                suffixIcon="arrowUpRightFromSquare"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.startsWith("https://github.com/") ? "GitHub repository" : "View project"}
              </SmartLink>
            )}
            {demo && (
              <SmartLink
                suffixIcon="arrowUpRightFromSquare"
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo
              </SmartLink>
            )}
          </Flex>
        </Column>
      </Flex>
    </Column>
  );
}
