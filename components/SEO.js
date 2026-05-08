import Head from 'next/head';

function buildJsonLd({ title, description, canonicalUrl, ogImage, ogType, article, faq, siteUrl, siteName, authorName, authorUrl }) {
  const graph = [];

  if (ogType === 'article' && article) {
    graph.push({
      '@type': 'BlogPosting',
      headline: title,
      description,
      datePublished: article.publishedTime,
      dateModified: article.modifiedTime || article.publishedTime,
      author: {
        '@type': 'Person',
        name: authorName || article.author,
        url: authorUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: siteName,
        url: siteUrl,
      },
      url: canonicalUrl,
      image: ogImage,
      keywords: article.tags ? article.tags.join(', ') : undefined,
      wordCount: article.wordCount,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    });

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/posts` },
        { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl },
      ],
    });
  } else {
    graph.push({
      '@type': 'WebSite',
      name: siteName,
      url: siteUrl,
      description,
    });
  }

  if (faq && faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  article,
  faq,
  siteUrl,
  siteName,
  authorName,
  authorUrl,
  twitterHandle,
}) {
  const jsonLd = buildJsonLd({
    title,
    description,
    canonicalUrl,
    ogImage,
    ogType,
    article,
    faq,
    siteUrl,
    siteName,
    authorName,
    authorUrl,
  });

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {article?.tags && (
        <meta name="keywords" content={article.tags.join(', ')} />
      )}

      {/* Canonical */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* OpenGraph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}
      {siteName && <meta property="og:site_name" content={siteName} />}

      {/* Article-specific OpenGraph */}
      {article?.publishedTime && (
        <meta property="article:published_time" content={article.publishedTime} />
      )}
      {article?.modifiedTime && (
        <meta property="article:modified_time" content={article.modifiedTime} />
      )}
      {article?.author && (
        <meta property="article:author" content={article.author} />
      )}
      {article?.tags &&
        article.tags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      {twitterHandle && <meta name="twitter:site" content={`@${twitterHandle}`} />}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
}
