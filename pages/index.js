import Link from 'next/link';
import { getPosts } from '../utils/mdx-utils';

import Footer from '../components/Footer';
import Header from '../components/Header';
import Layout, { GradientBackground } from '../components/Layout';
import ArrowIcon from '../components/ArrowIcon';
import { getGlobalData } from '../utils/global-data';
import SEO from '../components/SEO';

export default function Index({ posts, globalData }) {
  return (
    <Layout>
      <SEO
        title={globalData.blogTitle}
        description={globalData.description}
        canonicalUrl={globalData.siteUrl}
        ogImage={globalData.ogImage}
        siteUrl={globalData.siteUrl}
        siteName={globalData.name}
        twitterHandle={globalData.twitterHandle}
      />
      <Header name={globalData.name} />
      <main className="w-full">
        <h1 className="mb-12 text-3xl text-center lg:text-5xl">
          {globalData.blogTitle}
        </h1>
        <ul className="w-full" aria-label="Blog posts">
          {posts.map((post) => (
            <li
              key={post.filePath}
              className="transition border border-b-0 bg-white/10 border-gray-800/10 md:first:rounded-t-lg md:last:rounded-b-lg backdrop-blur-lg dark:bg-black/30 hover:bg-white/20 dark:hover:bg-black/50 dark:border-white/10 last:border-b"
            >
              <Link
                as={`/posts/${post.filePath.replace(/\.mdx?$/, '')}`}
                href={`/posts/[slug]`}
                className="block px-6 py-6 lg:py-10 lg:px-16 focus:outline-hidden focus:ring-4 focus:ring-primary/50"
              >
                {post.data.date && (
                  <time
                    dateTime={post.data.date}
                    className="mb-3 font-bold uppercase opacity-60 block"
                  >
                    {post.data.date}
                  </time>
                )}
                <h2 className="text-2xl md:text-3xl">{post.data.title}</h2>
                {post.data.description && (
                  <p className="mt-3 text-lg opacity-60">{post.data.description}</p>
                )}
                {post.data.tags && (
                  <ul aria-label="Tags" className="flex flex-wrap gap-2 mt-3">
                    {post.data.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-xs uppercase tracking-wide px-2 py-0.5 rounded bg-gray-200/50 dark:bg-gray-700/50 opacity-70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center gap-4 mt-2 text-sm opacity-50">
                  {post.data.readingTime && (
                    <span>{post.data.readingTime} min read</span>
                  )}
                </div>
                <ArrowIcon className="mt-4" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="fixed top-20 opacity-40 dark:opacity-60"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export function getStaticProps() {
  const posts = getPosts();
  const globalData = getGlobalData();

  return { props: { posts, globalData } };
}
