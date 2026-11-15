import { Column, Flex, Text } from "@once-ui-system/core";
import styles from "./about.module.scss";

type Props = {
  structure: { title: string; display: boolean; items: string[] }[];
  about: { tableOfContent: { display: boolean; subItems: boolean } };
};

export default function TableOfContents({ structure, about }: Props) {
  if (!about.tableOfContent.display) return null;
  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "inherit",
    textDecoration: "none",
  };
  return (
    <Column
      as="nav"
      aria-label="About page sections"
      left="0"
      position="fixed"
      paddingLeft="24"
      gap="32"
      m={{ hide: true }}
      style={{ top: "50%", transform: "translateY(-50%)", whiteSpace: "nowrap" }}
    >
      {structure
        .filter((section) => section.display)
        .map((section) => (
          <Column key={section.title} gap="12">
            <a
              href={`#${encodeURIComponent(section.title)}`}
              className={styles.hover}
              style={linkStyle}
            >
              <Flex aria-hidden="true" height="1" minWidth="16" background="neutral-strong" />
              <Text>{section.title}</Text>
            </a>
            {about.tableOfContent.subItems &&
              section.items.map((item) => (
                <a
                  key={item}
                  href={`#${encodeURIComponent(item)}`}
                  className={styles.hover}
                  style={{ ...linkStyle, paddingLeft: "1.5rem" }}
                >
                  <Flex aria-hidden="true" height="1" minWidth="8" background="neutral-strong" />
                  <Text>{item}</Text>
                </a>
              ))}
          </Column>
        ))}
    </Column>
  );
}
