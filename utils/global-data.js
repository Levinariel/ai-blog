export const getGlobalData = () => {
  const name = process.env.BLOG_NAME
    ? decodeURI(process.env.BLOG_NAME)
    : 'Jay Doe';
  const blogTitle = process.env.BLOG_TITLE
    ? decodeURI(process.env.BLOG_TITLE)
    : 'Next.js Blog Theme';
  const footerText = process.env.BLOG_FOOTER_TEXT
    ? decodeURI(process.env.BLOG_FOOTER_TEXT)
    : 'All rights reserved.';
  const siteUrl = process.env.SITE_URL
    ? decodeURI(process.env.SITE_URL)
    : 'https://example.com';
  const authorName = process.env.BLOG_AUTHOR
    ? decodeURI(process.env.BLOG_AUTHOR)
    : name;
  const authorUrl = process.env.BLOG_AUTHOR_URL
    ? decodeURI(process.env.BLOG_AUTHOR_URL)
    : siteUrl;
  const twitterHandle = process.env.BLOG_TWITTER
    ? decodeURI(process.env.BLOG_TWITTER)
    : '';
  const description = process.env.BLOG_DESCRIPTION
    ? decodeURI(process.env.BLOG_DESCRIPTION)
    : 'A blog about technology and AI.';
  const ogImage = process.env.BLOG_OG_IMAGE
    ? decodeURI(process.env.BLOG_OG_IMAGE)
    : `${siteUrl}/images/og-default.png`;

  return {
    name,
    blogTitle,
    footerText,
    siteUrl,
    authorName,
    authorUrl,
    twitterHandle,
    description,
    ogImage,
  };
};
