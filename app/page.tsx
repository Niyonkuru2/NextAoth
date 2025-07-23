import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <main className="flex min-h-screen items-center justify-center flex-col gap-4">
      <h1 className="text-4xl font-bold">Welcome to Bookmark Manager</h1>
      {session ? (
        <Link href="/dashboard" className="text-blue-500 underline">
          Go to Dashboard
        </Link>
      ) : (
        <Link href="/api/auth/signin" className="text-blue-500 underline">
          Login with GitHub
        </Link>
      )}
    </main>
  );
}
