import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { parse } from 'yaml';
import uptimeYaml from './data/uptime-openapi.yaml?raw';
import { uptimePages } from './lib/uptime-openapi.mjs';
import { renderReference } from './lib/uptime-reference.mjs';

const markdown = docsLoader();

export const collections = {
  docs: defineCollection({
    schema: docsSchema(),
    loader: {
      ...markdown,
      async load(context) {
        await markdown.load(context);
        const spec = parse(uptimeYaml);
        for (const page of uptimePages(spec)) {
          const { html, headings } = renderReference(spec, page);
          const data = await context.parseData({ id: page.id, data: {
            title: page.title, description: page.description, editUrl: false,
          } });
          const digest = context.generateDigest({ data, html, headings });
          // The sidebar needs a path, although no such file exists.
          context.store.set({ id: page.id, data, digest, filePath: `src/content/docs/${page.id}.md`, rendered: { html, metadata: { headings, imagePaths: [] } } });
        }
      },
    },
  }),
};
