import { PageAccess } from "@/components/PageAccess";
import { Flex, Meta, Schema } from "@once-ui-system/core";
import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person } from "@/resources";

export async function generateMetadata() {
  return {
    ...Meta.generate({
      title: gallery.title,
      description: gallery.description,
      baseURL: baseURL,
      image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
      path: gallery.path,
    }),
    alternates: { canonical: new URL("/gallery", baseURL).toString() },
  };
}

export default function Gallery() {
  return (
    <PageAccess path={"/gallery"}>
      <Flex maxWidth="l">
        <Schema
          as="webPage"
          baseURL={baseURL}
          title={gallery.title}
          description={gallery.description}
          path={gallery.path}
          image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
          author={{
            name: person.name,
            url: `${baseURL}${gallery.path}`,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <GalleryView />
      </Flex>
    </PageAccess>
  );
}
