import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page Not Found' };

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        padding: 24,
        textAlign: 'center',
        background: '#0f2744',
        color: '#faf8f4',
      }}
    >
      <p style={{ margin: 0, color: '#c99a5b', letterSpacing: '0.24em' }}>404</p>
      <h1 style={{ margin: 0, color: '#faf8f4' }}>Page not found</h1>
      <p style={{ margin: 0, color: '#faf8f4' }}>The page you are looking for has moved or does not exist.</p>
      <p style={{ margin: 0, display: 'flex', gap: 20 }}>
        <Link href="/" style={{ color: '#c99a5b' }}>Back to home</Link>
        <Link href="/properties" style={{ color: '#c99a5b' }}>View projects</Link>
      </p>
    </main>
  );
}
