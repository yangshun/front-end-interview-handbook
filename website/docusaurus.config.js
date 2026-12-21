const { existsSync } = require('node:fs');
const path = require('node:path');
const { themes } = require('prism-react-renderer');
const {
  default: ssrTemplate,
} = require('@docusaurus/core/lib/ssg/ssgTemplate.html');
const readingTime = require('reading-time');
const { root } = require('./sidebars');
const links = require('./src/remark/links');
const { repositoryUrl, discordUrl, xUrl } = require('./src/data/links');

const handbookName = 'Front End Interview Handbook';
const handbookYear = 2027;
const siteUrl = 'https://www.frontendinterviewhandbook.com';
const companyGuideCount = root.find(
  (item) => item.link?.slug === '/company-interview-questions',
).items.length;

function bannerUrl(pathname) {
  return `https://www.greatfrontend.com${pathname}?utm_source=frontendinterviewhandbook&utm_medium=referral&utm_content=banner&gnrs=frontendinterviewhandbook`;
}

module.exports = {
  title: `The Official ${handbookName} ${handbookYear}`,
  customFields: { handbookName, companyGuideCount },
  tagline:
    'Everything you need to prepare for front end interviews, from JavaScript coding and UI implementation to algorithms and system design.',
  url: siteUrl,
  baseUrl: '/',
  trailingSlash: false,
  favicon: 'img/favicon.svg',
  organizationName: 'yangshun',
  projectName: 'front-end-interview-handbook',
  onBrokenLinks: 'ignore',
  // React 18's streaming renderer pads some UTF-8 chunk boundaries with NULs.
  // Strip them before HTML minification so translated heading IDs and links match.
  ssrTemplate: ssrTemplate.replace(
    'it.appHtml',
    'it.appHtml.replaceAll("\\0", "")',
  ),
  markdown: {
    async parseFrontMatter(params) {
      const parsed = await params.defaultParseFrontMatter(params);
      const file = params.filePath.replaceAll('\\', '/');
      const { content, frontMatter } = parsed;
      if (file.includes('/blog/') && frontMatter.slug) {
        frontMatter.image ??= `/social/blog/${frontMatter.slug}.png`;
      }
      if (
        !file.includes('/contents/') &&
        !file.includes('/docusaurus-plugin-content-docs/')
      ) {
        return parsed;
      }

      const text = content.replace(/https?:\/\/[^\s)]+/g, '');
      frontMatter.readingMinutes = Math.max(
        1,
        Math.round(readingTime(text).minutes),
      );
      const chapter = path.basename(file, path.extname(file));
      const company = file.includes('/companies/')
        ? chapter.replace(/-front-end-interview-questions$/, '')
        : null;
      if (company) {
        const name = company === 'bytedance-tiktok' ? 'tiktok' : company;
        const logo = [
          `img/companies/${name}.svg`,
          `img/companies/${name}.webp`,
        ].find((file) => existsSync(path.join(__dirname, 'static', file)));
        if (logo) {
          frontMatter.sidebar_custom_props = {
            ...frontMatter.sidebar_custom_props,
            logo,
          };
        }
      }
      const art = company ? `companies/${company}` : chapter;
      const illustration = `img/chapters/${art}.svg`;
      if (existsSync(path.join(__dirname, 'static', illustration))) {
        // Only translated sources get a localized card. Other locales reuse
        // the original image, even when the page has a locale prefix.
        const locale = file.match(
          /\/i18n\/([^/]+)\/docusaurus-plugin-content-docs\//,
        )?.[1];
        const card = locale ? `${locale}/${art}` : art;
        frontMatter.image ??= `${siteUrl}/social/${card}.png`;
        frontMatter.sidebar_custom_props = {
          ...frontMatter.sidebar_custom_props,
          illustration,
        };
      }
      return parsed;
    },
  },
  themeConfig: {
    image: '/social/handbook.png',
    metadata: [
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
    ],
    announcementBar: {
      id: 'gfe',
      isCloseable: false,
      backgroundColor: 'var(--handbook-orange)',
      textColor: 'var(--handbook-ink)',
      content: `<span class="handbook-announcement">
        We're part of <a href="${bannerUrl('/')}" target="_blank" rel="noopener noreferrer">GreatFrontEnd</a><span class="handbook-announcement-detail">, a front end interview prep platform built by former Meta and Google engineers</span>.
        <a href="${bannerUrl('/interviews/promotions')}" target="_blank" rel="noopener noreferrer">View offers <span aria-hidden="true">↗</span></a>
      </span>`,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
    },
    navbar: {
      title: handbookName,
      logo: {
        alt: `${handbookName} Logo`,
        src: 'img/logo.svg',
        width: 200,
        height: 160,
      },
      items: [
        { to: 'introduction', label: 'Start reading', position: 'left' },
        {
          type: 'dropdown',
          position: 'left',
          label: 'Practice',
          items: [
            {
              label: 'Coding Questions',
              href: bannerUrl('/questions'),
            },
            {
              label: 'System Design',
              href: bannerUrl('/questions/system-design'),
            },
            {
              label: 'Quiz Questions',
              href: bannerUrl('/questions/quiz'),
            },
          ],
        },
        {
          to: 'front-end-system-design',
          label: 'System design',
          position: 'left',
        },
        { to: 'blog', label: 'Blog', position: 'left' },
        {
          type: 'localeDropdown',
          position: 'right',
          className: 'navbar-language',
        },
        { type: 'custom-github-stars', position: 'right' },
        {
          href: discordUrl,
          position: 'right',
          className: 'navbar-icon navbar-icon-discord',
          'aria-label': 'Discord channel',
          html: `<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 640 512" height="16" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z"></path></svg>`,
        },
        {
          href: xUrl,
          position: 'right',
          className: 'navbar-icon navbar-icon-twitter',
          'aria-label': 'Twitter page',
          html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="16" height="16" fill="currentColor" version="1.1"><path d="M178.57 127.15 290.27 0h-26.46l-97.03 110.38L89.34 0H0l117.13 166.93L0 300.25h26.46l102.4-116.59 81.8 116.59h89.34M36.01 19.54H76.66l187.13 262.13h-40.66"/></svg>`,
        },
      ],
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Yangshun Tay and GreatFrontEnd`,
      links: [
        {
          title: 'Handbook',
          items: [
            { label: 'Start reading', to: '/introduction' },
            { label: 'Company guides', to: '/company-interview-questions' },
            { label: 'Behavioral interviews', to: '/behavioral' },
            { label: 'Blog', to: '/blog' },
          ],
        },
        {
          title: 'Coding',
          items: [
            { label: 'JavaScript', to: '/coding/javascript-utility-function' },
            {
              label: 'User interfaces',
              to: '/coding/build-front-end-user-interfaces',
            },
            { label: 'Algorithms', to: '/coding/algorithms' },
            { label: 'Quiz questions', to: '/trivia' },
          ],
        },
        {
          title: 'System design',
          items: [
            { label: 'Overview', to: '/front-end-system-design' },
            {
              label: 'UI components',
              to: '/front-end-system-design/ui-components',
            },
            {
              label: 'Applications',
              to: '/front-end-system-design/applications',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'GreatFrontEnd',
              href: 'https://www.greatfrontend.com?utm_source=frontendinterviewhandbook&utm_medium=referral&utm_content=banner&gnrs=frontendinterviewhandbook',
            },
            {
              label: 'Tech Interview Handbook',
              href: 'https://www.techinterviewhandbook.org',
            },
            {
              label: 'Share your story',
              href: `${repositoryUrl}/edit/main/website/src/data/successStories.js`,
            },
            { label: 'Contact us', href: 'mailto:contact@greatfrontend.com' },
          ],
        },
      ],
    },
    algolia: {
      appId: '21T5PEFGI7',
      apiKey: '10d7777b44bc7e0495cc00e860918b03',
      indexName: 'frontendinterviewhandbook',
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          path: './contents',
          remarkPlugins: [links, require('./src/remark/workbook')],
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: `${repositoryUrl}/edit/main/website/`,
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        blog: {
          authorsMapPath: 'authors.json',
          readingTime: ({ content }) => readingTime(content).minutes,
          // Posts can specify their original byline. Listing cards use descriptions.
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
          remarkPlugins: [links],
        },
        pages: { remarkPlugins: [links] },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-D9B6CHX36V',
        },
        sitemap: {
          ignorePatterns: [
            '**/blog/authors',
            '/blog/tags/javascript',
            'blog/tags/career',
            'blog/tags/map',
            'blog/tags/object',
            'blog/tags/interview',
            'blog/tags/front-end',
            'blog',
            'blog/blog/javascript-object-vs-map',
            'blog/a-glimpse-into-front-end-interviews',
            '/blog/front-end-career-questions',
            'blog/are-front-end-development-skills-enough-for-a-career',
          ],
        },
      },
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-google-gtag',
      {
        id: 'universal-analytics',
        trackingID: 'UA-44622716-3',
        anonymizeIP: true,
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            to: '/css-questions',
            from: '/en/css-questions',
          },
          {
            to: '/html-questions',
            from: '/en/html-questions',
          },
          {
            to: '/javascript-questions',
            from: '/en/javascript-questions',
          },
        ],
      },
    ],
  ],
  scripts: [],
  i18n: {
    defaultLocale: 'en',
    locales: [
      'en',
      'zh-CN',
      'es',
      'ja-JP',
      'kr',
      'pl',
      'pt-BR',
      'ru',
      'tl',
      'bn',
    ],
    localeConfigs: {
      'zh-CN': {
        htmlLang: 'zh-CN',
        label: '简体中文',
        direction: 'ltr',
      },
      es: {
        label: 'Español',
        direction: 'ltr',
      },
      'ja-JP': {
        label: '日本語',
        direction: 'ltr',
      },
      kr: {
        label: '한국어',
        direction: 'ltr',
      },
      pl: {
        label: 'Polski',
        direction: 'ltr',
      },
      'pt-BR': {
        htmlLang: 'pt-BR',
        label: 'Português',
        direction: 'ltr',
      },
      ru: {
        label: 'Русский',
        direction: 'ltr',
      },
      tl: {
        label: 'Tagalog',
        direction: 'ltr',
      },
      bn: {
        label: 'বাংলা',
        direction: 'ltr',
      },
    },
  },
};
