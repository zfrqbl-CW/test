import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <a
              className={styles.brand}
              href="https://www.cloudways.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cloudways-logo.svg"
                alt="Cloudways"
                width={220}
                height={42}
              />
            </a>

            <h1>Your Next.js app is live</h1>

            <p className={styles.lead}>
              This is a sample Next.js starter from Cloudways. Use it as a
              template to ship your own project on Cloudways or any Node.js
              host.
            </p>

            <div className={styles.actions}>
              <a
                className={`${styles.btn} ${styles.btnPrimary}`}
                href="https://www.cloudways.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Cloudways
              </a>
              <a
                className={`${styles.btn} ${styles.btnSecondary}`}
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js docs
              </a>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-cloud.svg" alt="" width={960} height={640} />
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <section className={styles.section} aria-labelledby="next-steps">
          <h2 id="next-steps">Build from this template</h2>
          <p className={styles.sectionLead}>
            Replace this sample page with your routes, components, and content.
          </p>

          <ol className={styles.steps}>
            <li>
              <span className={styles.stepIndex}>01</span>
              <div>
                <h3>Develop locally</h3>
                <p>
                  Run <code>npm run dev</code> and edit{" "}
                  <code>src/app/</code>.
                </p>
              </div>
            </li>
            <li>
              <span className={styles.stepIndex}>02</span>
              <div>
                <h3>Build for production</h3>
                <p>
                  Create an optimized build with <code>npm run build</code>.
                </p>
              </div>
            </li>
            <li>
              <span className={styles.stepIndex}>03</span>
              <div>
                <h3>Deploy anywhere</h3>
                <p>
                  Run with PM2 on Cloudways, or deploy to Vercel, Railway,
                  Render, or a VPS.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <aside className={styles.notice}>
          <p>
            <strong>Sample app notice:</strong> This page is provided by
            Cloudways as a demonstration starter. Swap it for your own
            application to go live.
          </p>
        </aside>
      </main>

      <footer className={styles.footer}>
        <p>
          Sample app from{" "}
          <a
            href="https://www.cloudways.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cloudways
          </a>{" "}
          · Managed cloud hosting for developers
        </p>
      </footer>
    </div>
  );
}
