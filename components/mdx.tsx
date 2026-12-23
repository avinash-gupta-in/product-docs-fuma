import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Mermaid } from '@/components/mermaid';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Mermaid,
    img: (props) => {
      // Use the Markdown title ('...') or fall back to alt text if desired
      const caption = props.title;

      if (!caption) {
        return <ImageZoom {...(props as any)} />;
      }

      return (
        <figure className="my-6 flex flex-col items-center">
          <ImageZoom {...(props as any)} />
          <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">
            {caption}
          </figcaption>
        </figure>
      );
    },
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
