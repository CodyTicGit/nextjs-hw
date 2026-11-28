export default function GitHubLinkPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '650px', lineHeight: '1.6' }}>
      <h1>Project Repository & Final Project Idea</h1>
      <p>
        You can view the complete Next.js source code for this assignment on my{' '}
        <a
          href="https://github.com/CodyTicGit/nextjs-hw"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#0070f3', textDecoration: 'underline' }}
        >
          public GitHub repository
        </a>
        . For my final project, I plan to build an interactive web application that is an interactive wargaming list builder, showcasing dynamic client-side state management, clean API integration, and responsive UI design.
      </p>
    </main>
  );
}