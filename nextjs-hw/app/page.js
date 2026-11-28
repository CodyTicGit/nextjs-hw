

import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Next.js Homework</h1>
      <ul>
        <li><Link href="/counter">Counter Component</Link></li>
        <li><Link href="/githublink">GitHub Link & Final Project</Link></li>
        <li><Link href="/store">Fake Store Search</Link></li>
      </ul>
    </main>
  );
}