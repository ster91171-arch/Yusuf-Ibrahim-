export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>Yusuf Ibrahim</h1>
        <p className="tagline">New in Digital Technology</p>
      </div>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Welcome to my portfolio! I&apos;m exploring the exciting world of digital
          technology and building my skills in modern web development.
        </p>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🚀 Performance Monitoring</h3>
            <p>
              This site uses Vercel Speed Insights to track and optimize
              performance metrics including Core Web Vitals.
            </p>
          </div>
          <div className="feature-card">
            <h3>⚡ Modern Stack</h3>
            <p>
              Built with Next.js 14 App Router, React 18, and TypeScript for a
              cutting-edge development experience.
            </p>
          </div>
          <div className="feature-card">
            <h3>🎨 Responsive Design</h3>
            <p>
              Mobile-first design approach ensuring great user experience across
              all devices.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Yusuf Ibrahim. All rights reserved.</p>
        <p className="footer-note">
          Performance metrics tracked with{' '}
          <a
            href="https://vercel.com/docs/speed-insights"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel Speed Insights
          </a>
        </p>
      </footer>
    </main>
  );
}
