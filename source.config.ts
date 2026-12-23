import { defineConfig } from 'fumadocs-mdx/config';
import rehypeUnwrapImages from 'rehype-unwrap-images';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkMdxMermaid],
    rehypePlugins: (v) => [rehypeUnwrapImages, ...v],
  },
});