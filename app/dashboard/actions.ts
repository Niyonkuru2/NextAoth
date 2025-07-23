'use server';

import { db } from '@/db';
import { bookmarks } from '@/db/schema';
import { authOptions } from '@/lib/auth';
import { getServerSession } from 'next-auth';
import { eq } from 'drizzle-orm';

export async function addBookmark(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return;

  const title = formData.get('title') as string;
  const url = formData.get('url') as string;

  try {
    await db.insert(bookmarks).values({
      title,
      url,
      userId: session.user.id,
    });
    console.log('✅ Bookmark saved!');
  } catch (error) {
    console.error('❌ Failed to insert bookmark:', error);
  }
}

export async function deleteBookmark(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return;

  const id = formData.get('id');
  if (!id) return;

  try {
    await db.delete(bookmarks).where(eq(bookmarks.id, Number(id)));
    console.log('🗑️ Bookmark deleted');
  } catch (error) {
    console.error('❌ Failed to delete bookmark:', error);
  }
}

export async function updateBookmark(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return;

  const id = formData.get('id');
  const title = formData.get('title') as string;
  const url = formData.get('url') as string;

  if (!id || !title || !url) return;

  try {
    await db.update(bookmarks)
      .set({ title, url })
      .where(eq(bookmarks.id, Number(id)));
    console.log('✏️ Bookmark updated');
  } catch (error) {
    console.error('❌ Failed to update bookmark:', error);
  }
}
