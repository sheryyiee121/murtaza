import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Firestick IPTV UK Blog: Packages, Apps & Setup Guides',
  description: 'UK guides to Firestick IPTV subscriptions and packages, Sky Glass compatibility, official apps, device setup, and provider checks.',
  alternates: {
    canonical: '/blog'
  },
  keywords: [
    'Firestick IPTV subscription UK',
    'firestick packages uk',
    'Firestick subscription IPTV',
    'IPTV on Firestick UK',
    'Sky Glass Firestick',
    'sky glass iptv',
    'Firestick IPTV setup'
  ],
  openGraph: {
    title: 'Firestick IPTV Blog & UK Streaming Guides',
    description: 'Practical UK-focused guides to Firestick, streaming apps, and IPTV subscriptions.',
    url: 'https://www.quicktvpackagess.co.uk/blog',
    locale: 'en_GB',
    type: 'website'
  }
};

const blogs = [
  {
    id: 8,
    title: 'Firestick IPTV Subscription UK: Packages, Prices & Renewal',
    date: 'December 26, 2026',
    excerpt: 'Compare Firestick IPTV packages by full-term cost, supported devices, renewal and cancellation terms, and provider rights.',
    readTime: '6 min read'
  },
  {
    id: 9,
    title: 'IPTV Player vs Subscription on Firestick: UK Guide',
    date: 'December 26, 2026',
    excerpt: 'Understand what a Firestick IPTV player does, what a subscription provides, and how to check an app and service safely.',
    readTime: '5 min read'
  },
  {
    id: 1,
    title: 'How to Stop Buffering on Firestick IPTV',
    date: 'October 1, 2026',
    excerpt: 'Work through practical Wi-Fi, device, and app checks that may help diagnose buffering on a Fire TV Stick.',
    readTime: '4 min read'
  },
  {
    id: 2,
    title: 'Top 10 Must-Have Apps for Firestick in 2026',
    date: 'September 24, 2026',
    excerpt: 'Learn how to find compatible Fire TV apps, check their publishers, and install them from official sources.',
    readTime: '6 min read'
  },
  {
    id: 3,
    title: 'TiviMate vs IPTV Smarters: Which is Better?',
    date: 'September 15, 2026',
    excerpt: 'Compare IPTV player interfaces and check current features, pricing, and device compatibility before choosing.',
    readTime: '5 min read'
  },
  {
    id: 4,
    title: 'The Ultimate Guide to Cord-Cutting',
    date: 'September 5, 2026',
    excerpt: 'Review your TV and streaming costs in the UK and compare legitimate, authorised services before changing packages.',
    readTime: '8 min read'
  },
  {
    id: 5,
    title: 'Sky Glass IPTV on Firestick: Compatibility & UK Price Guide',
    date: 'October 30, 2026',
    excerpt: 'Understand Sky Glass and Firestick compatibility, what “Sky Glass IPTV” means, and which price and service terms to verify.',
    readTime: '5 min read'
  },
  {
    id: 6,
    title: 'Firestick Packages UK: Apps, IPTV & Subscriptions Compared',
    date: 'October 30, 2026',
    excerpt: 'Compare UK Firestick packages, IPTV subscriptions, app compatibility, full-term cost, renewals, and content rights.',
    readTime: '6 min read'
  },
  {
    id: 7,
    title: 'IPTV on Firestick UK: Safe Setup & Subscription Guide',
    date: 'October 30, 2026',
    excerpt: 'Learn how IPTV on Firestick works, how apps differ from subscriptions, and how to check compatibility and provider rights.',
    readTime: '5 min read'
  }
];

export default function BlogPage() {
  return (
    <main id="main-content" style={{ background: "#000", minHeight: "100vh", paddingTop: "120px" }}>
      <style>{`
        .blog-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px 80px;
          font-family: var(--font-geist-sans), sans-serif;
        }

        .blog-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .blog-title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 900;
          color: #fff;
          margin-bottom: 16px;
          letter-spacing: -1px;
        }

        .blog-subtitle {
          color: #aaa;
          font-size: 18px;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .blog-card {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          border-radius: 12px;
          padding: 30px;
          transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
          display: flex;
          flex-direction: column;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.5);
          border-color: #333;
        }

        .blog-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #00d2ff;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 16px;
          letter-spacing: 1px;
        }

        .blog-card-title {
          font-size: 22px;
          font-weight: 800;
          color: #fff;
          margin: 0 0 16px 0;
          line-height: 1.3;
        }

        .blog-card-excerpt {
          font-size: 15px;
          color: #888;
          line-height: 1.6;
          margin: 0 0 24px 0;
          flex-grow: 1;
        }

        .blog-read-more {
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }

        .blog-read-more:hover {
          color: #00d2ff;
        }

        .blog-read-more svg {
          width: 16px;
          height: 16px;
        }
      `}</style>
      <div className="blog-container">
        <div className="blog-header">
          <h1 className="blog-title">Firestick IPTV Blog</h1>
          <p className="blog-subtitle">
            Compare <Link href="/blog/8">Firestick IPTV subscriptions</Link> and{' '}
            <Link href="/blog/6">Firestick packages</Link>, check{' '}
            <Link href="/blog/5">Sky Glass and Firestick compatibility</Link>, or follow our{' '}
            <Link href="/blog/7">safe IPTV on Firestick guide</Link>.
          </p>
        </div>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <div className="blog-meta">
                <span>{blog.date}</span>
                <span>{blog.readTime}</span>
              </div>
              <h2 className="blog-card-title">{blog.title}</h2>
              <p className="blog-card-excerpt">{blog.excerpt}</p>
              <Link href={`/blog/${blog.id}`} className="blog-read-more">
                Read Article
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
