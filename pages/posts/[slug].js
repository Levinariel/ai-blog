import { getGlobalData } from '../../utils/global-data';
import {
  getNextPostBySlug,
  getPostBySlug,
  getPreviousPostBySlug,
  getPostFilePaths,
} from '../../utils/mdx-utils';

import { MDXRemote } from 'next-mdx-remote';
import Head from 'next/head';
import Link from 'next/link';
import ArrowIcon from '../../components/ArrowIcon';
import CustomImage from '../../components/CustomImage';
import CustomLink from '../../components/CustomLink';
import FAQ from '../../components/FAQ';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import KeyTakeaway from '../../components/KeyTakeaway';
import Layout, { GradientBackground } from '../../components/Layout';
import SEO from '../../components/SEO';
import Stat from '../../components/Stat';

const components = {
  a: CustomLink,
  Head,
  img: CustomImage,
  FAQ,
  KeyTakeaway,
  Stat,
};

export default function PostPage({
  source,
  frontMatter,
  prevPost,
  nextPost,
  globalData,
  slug,
}) {
  const canonicalUrl = `${globalData.siteUrl}/posts/${slug}`;
  const ogImage = frontMatter.ogImage || globalData.ogImage;
  const author = frontMatter.author || globalData.authorName;

  return (
    <Layout>
      <SEO
        title={`${frontMatter.title} - ${globalData.name}`}
        description={frontMatter.description}
        canonicalUrl={canonicalUrl}
        ogImage={ogImage}
        ogType="article"
        siteUrl={globalData.siteUrl}
        siteName={globalData.name}
        authorName={author}
        authorUrl={globalData.authorUrl}
        twitterHandle={globalData.twitterHandle}
        article={{
          publishedTime: frontMatter.date,
          modifiedTime: frontMatter.modified || frontMatter.date,
          author,
          tags: frontMatter.tags,
          wordCount: frontMatter.wordCount,
        }}
        faq={frontMatter.faq}
      />
      <Header name={globalData.name} />

      <article
        className="px-6 md:px-0"
        itemScope
        itemType="https://schema.org/BlogPosting"
      >
        <header className="mb-10">
          <h1
            className="mb-6 text-3xl text-center md:text-5xl dark:text-white"
            itemProp="headline"
          >
            {frontMatter.title}
          </h1>

          {frontMatter.description && (
            <p
              className="mb-4 text-xl text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
              itemProp="description"
            >
              {frontMatter.description}
            </p>
          )}

          <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            {frontMatter.date && (
              <time
                dateTime={frontMatter.date}
                itemProp="datePublished"
                className="font-medium"
              >
                {new Date(frontMatter.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}
            {frontMatter.modified && (
              <time dateTime={frontMatter.modified} itemProp="dateModified" className="hidden">
                {frontMatter.modified}
              </time>
            )}
            {author && (
              <span itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">By {author}</span>
              </span>
            )}
            {frontMatter.readingTime && (
              <span>{frontMatter.readingTime} min read</span>
            )}
            {frontMatter.wordCount && (
              <span itemProp="wordCount" className="hidden">
                {frontMatter.wordCount}
              </span>
            )}
          </div>

          {frontMatter.tags && frontMatter.tags.length > 0 && (
            <ul
              aria-label="Article tags"
              className="flex flex-wrap justify-center gap-2 mt-4"
            >
              {frontMatter.tags.map((tag) => (
                <li
                  key={tag}
                  className="text-xs uppercase tracking-wide px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        <section itemProp="articleBody" className="prose dark:prose-invert max-w-none">
          <MDXRemote {...source} components={components} />
        </section>

        {frontMatter.faq && frontMatter.faq.length > 0 && (
          <FAQ items={frontMatter.faq} />
        )}

        <footer>
          <nav
            aria-label="Post navigation"
            className="grid mt-12 md:grid-cols-2 lg:-mx-24"
          >
            {prevPost && (
              <Link
                href={`/posts/${prevPost.slug}`}
                className="flex flex-col px-10 py-8 text-center transition border border-gray-800/10 bg-white/10 md:text-right first:rounded-t-lg md:first:rounded-tr-none md:first:rounded-l-lg last:rounded-r-lg last:rounded-b-lg backdrop-blur-lg dark:bg-black/30 hover:bg-white/20 dark:hover:bg-black/50 dark:border-white/10 last:border-t md:border-r-0 md:last:border-r md:last:rounded-r-none"
              >
                <p className="mb-4 text-gray-500 uppercase dark:text-white dark:opacity-60">
                  Previous
                </p>
                <h4 className="mb-6 text-2xl text-gray-700 dark:text-white">
                  {prevPost.title}
                </h4>
                <ArrowIcon className="mx-auto mt-auto transform rotate-180 md:mr-0" />
              </Link>
            )}
            {nextPost && (
              <Link
                href={`/posts/${nextPost.slug}`}
                className="flex flex-col px-10 py-8 text-center transition border border-t-0 border-b-0 border-gray-800/10 bg-white/10 md:text-left md:first:rounded-t-lg last:rounded-b-lg first:rounded-l-lg md:last:rounded-bl-none md:last:rounded-r-lg backdrop-blur-lg dark:bg-black/30 hover:bg-white/20 dark:hover:bg-black/50 dark:border-white/10 first:border-t first:rounded-t-lg md:border-t last:border-b"
              >
                <p className="mb-4 text-gray-500 uppercase dark:text-white dark:opacity-60">
                  Next
                </p>
                <h4 className="mb-6 text-2xl text-gray-700 dark:text-white">
                  {nextPost.title}
                </h4>
                <ArrowIcon className="mx-auto mt-auto md:ml-0" />
              </Link>
            )}
          </nav>
        </footer>
      </article>

      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="absolute -top-32 opacity-30 dark:opacity-50"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export const getStaticProps = async ({ params }) => {
  const globalData = getGlobalData();
  const { mdxSource, data } = await getPostBySlug(params.slug);
  const prevPost = getPreviousPostBySlug(params.slug);
  const nextPost = getNextPostBySlug(params.slug);

  return {
    props: {
      globalData,
      source: mdxSource,
      frontMatter: data,
      prevPost,
      nextPost,
      slug: params.slug,
    },
  };
};

export const getStaticPaths = async () => {
  const paths = getPostFilePaths()
    .map((path) => path.replace(/\.mdx?$/, ''))
    .map((slug) => ({ params: { slug } }));

  return {
    paths,
    fallback: false,
  };
};
