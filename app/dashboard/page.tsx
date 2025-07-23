// app/dashboard/page.tsx
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/db';
import { bookmarks } from '@/db/schema';
import { eq } from 'drizzle-orm';
import DashboardClient from './DashboardClient';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return <div>Unauthorized</div>;

  const userBookmarks = await db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.userId, session.user.id));

  return <DashboardClient session={session} bookmarks={userBookmarks} />;
}
