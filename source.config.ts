import { defineConfig } from 'fumadocs-mdx/config';
import rehypeUnwrapImages from 'rehype-unwrap-images';

export default defineConfig({
  mdxOptions: {
    rehypePlugins: (v) => [rehypeUnwrapImages, ...v],
  },
});