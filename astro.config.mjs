// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';

const GITHUB = 'https://github.com/mapmyenterprise/mme';

export default defineConfig({
  // Short, stable URLs used in the toolkit README, org profile and announcements.
  redirects: {
    '/docs': '/start/quickstart/',
    '/install': '/start/quickstart/',
    '/open-core': '/project/open-core/',
    '/imprint': '/project/imprint/',
    '/privacy': '/project/privacy/',
    '/roadmap': '/project/roadmap/',
    '/brand': '/project/brand/',
    '/southgate': '/examples/southgate/viewer/',
    // Beam EA's website moved with its repository (beam -> beam-ea) on 2026-12-31.
    '/beam': 'https://mapmyenterprise.github.io/beam-ea/',
    '/beam/de': 'https://mapmyenterprise.github.io/beam-ea/de/',
    '/beam/app': 'https://mapmyenterprise.github.io/beam-ea/app/',
  },
  site: 'https://mapmyenterprise.com',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: '/mapmyenterprise',
      description:
        'An open, AI-first toolkit to map a whole enterprise in days: a guided agent skill, a minimal metamodel, an MCP server, catalogs and exporters.',
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: GITHUB },
        { icon: 'comment-alt', label: 'Discussions', href: `${GITHUB}/discussions` },
        { icon: 'rss', label: 'RSS', href: 'https://mapmyenterprise.com/blog/rss.xml' },
      ],
      editLink: { baseUrl: 'https://github.com/mapmyenterprise/mapmyenterprise.github.io/edit/main/' },
      lastUpdated: false,
      customCss: [
        '@fontsource/ibm-plex-sans/400.css',
        '@fontsource/ibm-plex-sans/500.css',
        '@fontsource/ibm-plex-sans/600.css',
        '@fontsource/ibm-plex-sans/400-italic.css',
        '@fontsource/ibm-plex-mono/400.css',
        '@fontsource/ibm-plex-mono/500.css',
        '@fontsource/ibm-plex-mono/600.css',
        './src/styles/theme.css',
      ],
      components: {
        Footer: './src/components/Footer.astro',
        Hero: './src/components/Hero.astro',
      },
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#14262B' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://mapmyenterprise.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: '/mapmyenterprise: Map your enterprise in a week.' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://mapmyenterprise.com/og.png' } },
      ],
      plugins: [
        starlightBlog({
          title: 'Blog',
          prefix: 'blog',
          postCount: 10,
          recentPostCount: 5,
          authors: {
            team: {
              name: 'mapmyenterprise',
              url: 'https://github.com/mapmyenterprise',
            },
          },
        }),
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Quickstart', slug: 'start/quickstart' },
            { label: 'Claude Code', slug: 'start/claude-code' },
            { label: 'Other agents', slug: 'start/other-agents' },
            { label: 'MCP clients', slug: 'start/mcp-clients' },
            { label: 'CLI and Docker', slug: 'start/cli-docker' },
            { label: 'Survey page', slug: 'start/survey' },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'Minimal Valuable Map', slug: 'concepts/minimal-valuable-map' },
            { label: 'The mme-core metamodel', slug: 'concepts/metamodel' },
            { label: 'Provenance and confidence', slug: 'concepts/provenance' },
            { label: 'Assessment scales', slug: 'concepts/assessment' },
            { label: 'Facets and coverage', slug: 'concepts/coverage' },
            { label: 'Occasions', slug: 'concepts/occasions' },
          ],
        },
        {
          label: 'Method',
          items: [
            { label: 'The nine phases', slug: 'method' },
            { label: '1 Init', slug: 'method/init' },
            { label: '2 Research', slug: 'method/research' },
            { label: '3 Identity and experience', slug: 'method/identity' },
            { label: '4 Capability map', slug: 'method/capabilities' },
            { label: '5 Organisation', slug: 'method/organisation' },
            { label: '6 Applications and technology', slug: 'method/applications' },
            { label: '7 Information', slug: 'method/information' },
            { label: '8 Value streams', slug: 'method/value-streams' },
            { label: '9 Review and output', slug: 'method/review' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'MCP tools', slug: 'reference/mcp-tools' },
            { label: 'CLI', slug: 'reference/cli' },
            { label: 'Model file format', slug: 'reference/file-format' },
            { label: 'Validation and gap codes', slug: 'reference/validation' },
            { label: 'Exports', slug: 'reference/exports' },
            {
              label: 'From the toolkit repo',
              collapsed: true,
              items: [{ autogenerate: { directory: 'reference/toolkit' } }],
            },
          ],
        },
        {
          label: 'Catalogs',
          items: [
            { label: 'Overview', slug: 'catalogs' },
            { label: 'Capability catalogs', items: [{ autogenerate: { directory: 'catalogs/capabilities' } }] },
            { label: 'Question catalogs', collapsed: true, items: [{ autogenerate: { directory: 'catalogs/questions' } }] },
          ],
        },
        {
          label: 'Playbooks',
          items: [
            { label: 'Overview', slug: 'playbooks' },
            { label: 'Library', items: [{ autogenerate: { directory: 'playbooks/library' } }] },
          ],
        },
        {
          label: 'Examples',
          items: [
            { label: 'SouthGate Inc.', slug: 'examples/southgate' },
            { label: 'SouthGate in five days', slug: 'examples/southgate/five-days' },
            { label: 'Minimal example', slug: 'examples/minimal' },
          ],
        },
        { label: 'FAQ', slug: 'faq' },
        {
          label: 'Community',
          items: [
            { label: 'Channels', slug: 'community' },
            { label: 'Contribute', slug: 'community/contribute' },
            { label: 'Map Night', slug: 'community/map-night' },
            { label: 'Showcase', slug: 'community/showcase' },
            { label: 'Governance', slug: 'community/governance' },
          ],
        },
        {
          label: 'Project',
          items: [
            { label: 'Open core', slug: 'project/open-core' },
            { label: 'Roadmap 2027', slug: 'project/roadmap' },
            { label: 'Brand and trademark', slug: 'project/brand' },
            { label: 'Licences', slug: 'project/licences' },
            { label: 'Privacy', slug: 'project/privacy' },
            { label: 'Imprint', slug: 'project/imprint' },
          ],
        },
      ],
    }),
  ],
});
