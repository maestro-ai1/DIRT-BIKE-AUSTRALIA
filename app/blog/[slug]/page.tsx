import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, SITE, PRODUCTS } from '@/src/config/site';
import { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { blogTags, blogSeoTitle } from '@/src/config/blog-seo';
import { withRemapFaqs } from '@/src/config/post-faq-remap';
import type { NewPost } from '@/src/config/posts-2026-10';
import { RichPostArticle } from '@/components/RichPostArticle';
import { BlogBuyBlock } from '@/components/BlogBuyBlock';
import { AuthorityLinks } from '@/components/AuthorityLinks';
import { BlogRelatedBikes, shopSlugsIn } from '@/components/BlogRelatedBikes';
import { productsForPost } from '@/lib/relatedProducts';
import { externalUrlsIn } from '@/src/config/authority-links';
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, Zap } from 'lucide-react';

/** Meta description 110-158 characters: the stored text when it fits, otherwise trimmed at a word boundary or extended with the site line. */
function fitMeta(text: string): string {
  const MAX = 156, MIN = 112;
  let out = text.replace(/\s+/g, ' ').trim();
  if (out.length > MAX) out = out.slice(0, MAX - 1).replace(/[\s,;:-]+\S*$/, '').replace(/[\s,;:.-]+$/, '') + '.';
  for (const tail of [' Updated guide from Electric Dirt Bike Australia.', ' Shop genuine Australian stock.']) {
    if (out.length >= MIN) break;
    if (out.length + tail.length <= MAX) out += tail;
  }
  return out;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  const title = blogSeoTitle(post.slug, post.title);
  const meta = (post as Partial<NewPost>).metaDescription;
  const descRaw = `${post.excerpt} Expert electric dirt bike guides from Electric Dirt Bike Australia — Mittagong NSW.`;
  const description = fitMeta(meta ?? post.excerpt);
  void descRaw;

  const categoryKeywords: Record<string, string> = {
    Comparisons: 'electric dirt bike comparison australia, sur ron vs talaria, best electric dirt bike australia',
    Guides: 'electric dirt bike guide australia, 72v battery upgrade, electric bike maintenance australia',
    Innovations: 'electric motocross australia, stark varg australia, electric dirt bike news',
    'Legal & Safety': 'are electric dirt bikes legal australia, electric bike laws australia, electric dirt bike registration',
  };
  const baseKeywords = categoryKeywords[post.category] ?? 'electric dirt bike australia, electric bike guide, sur ron talaria australia';
  const tagList = blogTags(post.slug);
  const keywords = tagList.length ? `${tagList.join(', ')}, ${baseKeywords}` : baseKeywords;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://${SITE.domain}/blog/${post.slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://${SITE.domain}/blog/${post.slug}/`,
      siteName: 'Electric Dirt Bike Australia',
      locale: 'en_AU',
      type: 'article',
      images: [
        {
          url: `https://${SITE.domain}${post.image}`,
          width: 1200,
          height: 675,
          alt: (post as { imageAlt?: string }).imageAlt ?? post.title,
        },
      ],
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const found = POSTS.find((p) => p.slug === slug);
  const post = found && withRemapFaqs(found);

  if (!post) {
    notFound();
  }

  if ((post as Partial<NewPost>).rich) return <RichPostArticle post={post as unknown as NewPost} />;

  const relatedPosts = POSTS.filter((p) => p.slug !== post.slug);
  const seenShop = shopSlugsIn(post);
  const featuredBike = productsForPost(post.slug, 1, [], true)[0] ?? PRODUCTS[0];

  // Table of contents: every "### " section becomes an H2 with an anchor id, listed in "In this guide" near the top.
  const slugifyHeading = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  // Post content is "### Heading" lines and paragraphs. A heading is often followed by its paragraph on the very next line (no blank line),
  // so parse line by line: each "### " line is an H2 on its own and the lines after it form the paragraph.
  type Block = { kind: 'h' | 'p'; text: string };
  const blocks: Block[] = [];
  for (const raw of post.content.split('\n\n')) {
    let buf: string[] = [];
    const flush = () => {
      if (buf.length) blocks.push({ kind: 'p', text: buf.join(' ') });
      buf = [];
    };
    for (const line of raw.split('\n')) {
      if (line.startsWith('### ')) {
        flush();
        blocks.push({ kind: 'h', text: line.slice(4) });
      } else if (line.trim()) {
        buf.push(line);
      }
    }
    flush();
  }
  const headings = blocks.filter((b) => b.kind === 'h').map((b) => b.text);
  const headingIndexAt: number[] = [];
  blocks.reduce((n, b) => {
    const next = b.kind === 'h' ? n + 1 : n;
    headingIndexAt.push(next);
    return next;
  }, -1);
  const headingIds = headings.map((h, i) => `${slugifyHeading(h)}${headings.indexOf(h) !== i ? `-${i + 1}` : ''}`);
  const wordCount = post.content.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(Boolean).length;
  const imageAlt = (post as { imageAlt?: string }).imageAlt ?? post.title;
  const articleKeywords = blogTags(post.slug);

  const legacyFaqs = ((post as { faqs?: { q: string; a: string }[] }).faqs ?? []);
  const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: `https://${SITE.domain}${post.image}`,
      inLanguage: 'en-AU',
      wordCount,
      ...(articleKeywords.length ? { keywords: articleKeywords.join(', ') } : {}),
      articleSection: post.category,
      datePublished: post.date,
      dateModified: post.date,
      author: {
        '@type': 'Organization',
        name: SITE.name,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        logo: {
          '@type': 'ImageObject',
          url: `https://${SITE.domain}/images/hero_surron_trail_1790338185425.jpg`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://${SITE.domain}/blog/${post.slug}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `https://${SITE.domain}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `https://${SITE.domain}/blog/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `https://${SITE.domain}/blog/${post.slug}/`,
        },
      ],
    },
    ...(legacyFaqs.length
      ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: legacyFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripLinks(f.a) } })),
        }]
      : []),
  ];

  return (
    <div className="py-12 min-h-screen">
      <JsonLd data={schemaData} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
          <Link href="/" className="hover:text-sky-600">Home</Link>
          <span>/</span>
          <Link href="/blog/" className="hover:text-sky-600">Blog</Link>
          <span>/</span>
          <span className="text-slate-900 font-bold truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-sky-100 text-sky-800 font-bold text-xs rounded-full uppercase tracking-wider">
              {post.category}
            </span>
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Feature Image */}
        <div className="relative aspect-16/9 rounded-3xl overflow-hidden border border-slate-200 shadow-md">
          <img
            src={post.image}
            alt={imageAlt}
            width={1280}
            height={720}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Table of contents */}
        {headings.length >= 3 && (
          <nav aria-label="Table of contents" className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-300 shadow-sm">
            <p className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">In this guide</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-decimal list-inside text-sm text-slate-700">
              {headings.map((h, i) => (
                <li key={headingIds[i]} className="leading-snug">
                  <a href={`#${headingIds[i]}`} className="text-sky-800 hover:underline font-medium">
                    {h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Article Content */}
        <article className="bg-white p-6 sm:p-12 rounded-3xl border border-slate-200/90 shadow-sm text-slate-800 text-sm sm:text-base leading-relaxed space-y-6">
          {blocks.map((block, index) => {
            const paragraph = block.text;
            if (block.kind === 'h') {
              return (
                <h2 key={index} id={headingIds[headingIndexAt[index]]} className="text-xl sm:text-2xl font-bold text-slate-900 pt-4 tracking-tight scroll-mt-28">
                  {paragraph}
                </h2>
              );
            }
            // Render inline [text](url) markdown links
            const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g;
            const parts: React.ReactNode[] = [];
            let last = 0;
            let m: RegExpExecArray | null;
            while ((m = linkRegex.exec(paragraph)) !== null) {
              if (m.index > last) parts.push(paragraph.slice(last, m.index));
              const isInternal = m[2].includes('electricdirtbikeaustralia.com.au');
              parts.push(
                <a
                  key={m.index}
                  href={m[2]}
                  target={isInternal ? '_self' : '_blank'}
                  rel={isInternal ? undefined : 'noopener noreferrer'}
                  className="text-sky-600 underline hover:text-sky-800 font-medium"
                >
                  {m[1]}
                </a>
              );
              last = m.index + m[0].length;
            }
            if (last < paragraph.length) parts.push(paragraph.slice(last));
            return (
              <p key={index} className="text-slate-700 leading-relaxed">
                {parts.length > 0 ? parts : paragraph}
              </p>
            );
          })}

          {legacyFaqs.length > 0 && (
            <section aria-labelledby="frequently-asked-questions" className="space-y-4 pt-4">
              <h2 id="frequently-asked-questions" className="text-xl sm:text-2xl font-bold text-slate-900 pt-4 tracking-tight scroll-mt-28">Frequently Asked Questions</h2>
              {legacyFaqs.map((f, i) => (
                <div key={i} className="border-t border-slate-200 pt-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{f.q}</h3>
                  <p className="mt-1 text-slate-700 leading-relaxed">
                    {f.a.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, k) => {
                      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                      if (!m) return part;
                      const internal = m[2].startsWith('/') || m[2].includes(SITE.domain);
                      return <a key={k} href={m[2]} {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="text-sky-600 underline hover:text-sky-800 font-medium">{m[1]}</a>;
                    })}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Contextual Product Callout */}
          <div className="mt-8 p-6 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                Recommended Bike for Australian Trails
              </span>
              <p className="text-lg font-bold text-white mt-1">
                {featuredBike.name}
              </p>
              <p className="text-xs text-slate-300 mt-1">
                {featuredBike.shortDescription}
              </p>
            </div>
            <Link
              href={`/shop/${featuredBike.slug}/`}
              className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs rounded-xl shrink-0 transition-colors shadow-md"
            >
              View Model Specs →
            </Link>
          </div>
          <BlogBuyBlock slug={post.slug} />
        </article>

        <BlogRelatedBikes slug={post.slug} avoid={[...seenShop, featuredBike.slug]} />

        <AuthorityLinks path={`/blog/${post.slug}/`} className="mb-0" exclude={externalUrlsIn(post)} />

        {/* Blog tags: Semrush informational keywords for this topic */}
        {blogTags(post.slug).length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3" aria-labelledby="post-tags">
            <h2 id="post-tags" className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Related Topics</h2>
            <ul className="flex flex-wrap gap-2">
              {blogTags(post.slug).map((t) => (
                <li key={t} className="px-3 py-1.5 rounded-full bg-slate-50 text-xs font-semibold text-slate-600 border border-slate-200">{t}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Other Guides */}
        {relatedPosts.length > 0 && (
          <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                More Riding Guides &amp; Comparisons
              </h3>
              <Link
                href="/blog/"
                className="text-xs font-bold text-sky-600 hover:text-sky-800"
              >
                Browse All Guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.slice(0, 4).map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}/`}
                  className="p-5 bg-white rounded-2xl border border-slate-200 hover:border-sky-500 shadow-xs hover:shadow-md transition-all group block"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 block mb-1">
                    {r.category}
                  </span>
                  <h4 className="font-bold text-slate-900 group-hover:text-sky-600 text-sm leading-snug mb-2 transition-colors">
                    {r.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {r.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
