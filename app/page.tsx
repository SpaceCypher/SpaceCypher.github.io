import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'SpaceCypher',
  description: 'Technical writing on agent systems, infrastructure, and deterministic execution boundaries.',
  openGraph: {
    title: 'SpaceCypher',
    description: 'Technical writing on agent systems, infrastructure, and deterministic execution boundaries.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://spacecypher.github.io',
  },
};

const articles = [
  {
    slug: 'execution-containment',
    title: 'Execution Containment for Tool-Using AI Agents',
    subtitle: 'Why probabilistic planners need deterministic execution boundaries.',
    date: 'Feb 21, 2026',
    readingTime: '14 min read',
  },
];

export default function Home() {
  return (
    <div className="container home-page">
      <div className="home-pub-header">
        <p className="home-pub-label">Technical Writing</p>
        <h1 className="home-pub-title">SpaceCypher</h1>
      </div>

      <div className="home-posts">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/${article.slug}/`}
            className="article-card"
          >
            <div className="article-card-meta">
              <span>{article.date}</span>
              <span>{article.readingTime}</span>
            </div>
            <div className="article-card-title">{article.title}</div>
            <div className="article-card-subtitle">{article.subtitle}</div>
          </Link>
        ))}
      </div>

      <footer className="home-footer">
        <p>© 2026 Sanidhya Kumar</p>
        <p>
          <a href="https://github.com/SpaceCypher/Caltrop" target="_blank" rel="noopener noreferrer">
            Caltrop v0.1 ↗
          </a>
        </p>
      </footer>
    </div>
  );
}

