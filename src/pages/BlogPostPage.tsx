import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { BLOG_POSTS, BUSINESS_INFO, type BlogPost } from '../data/siteData';

export function BlogPostPage({ post }: { post: BlogPost }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${post.title} | ${BUSINESS_INFO.name}`;
  }, [post.slug, post.title]);

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 5);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Moving Guides</span>
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Article */}
          <article className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 mb-6">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="max-h-[420px] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-zinc-500">
              <span className="rounded-full bg-red-50 px-3 py-1 text-red-700 font-bold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-red-500" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900">
              {post.title}
            </h1>

            <div
              className="mt-6 space-y-4 text-base leading-relaxed text-zinc-700 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-zinc-900 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-zinc-900 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_a]:text-red-600 [&_a]:font-semibold [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-red-200 bg-gradient-to-br from-rose-50/70 via-white to-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-zinc-900">
                Need a Moving Quote?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                Call our Edinburgh &amp; UK dispatch team or request an instant fixed-price quote online.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  <span>Request Free Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 hover:border-red-300"
                >
                  <Phone className="h-3.5 w-3.5 text-red-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6">
              <h3 className="text-base font-extrabold text-zinc-900 mb-4">
                Latest Articles
              </h3>
              <div className="space-y-3">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/${item.slug}`}
                    className="group flex items-start gap-3 rounded-xl bg-white p-2.5 border border-zinc-200/80 transition-colors hover:border-red-200"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-14 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-xs font-bold text-zinc-900 group-hover:text-red-600">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] text-zinc-500">{item.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
