// app/dashboard/DashboardClient.tsx
'use client';

import { useState } from 'react';
import { addBookmark, deleteBookmark, updateBookmark } from './actions';

export default function DashboardClient({ session, bookmarks }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');

  const handleEdit = (bookmark) => {
    setEditId(bookmark.id);
    setEditTitle(bookmark.title);
    setEditUrl(bookmark.url);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl mb-4">Hi, {session.user.name}</h1>

      <form action={addBookmark} className="mb-6 space-y-2">
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="border p-2 w-full"
          required
        />
        <input
          type="url"
          name="url"
          placeholder="https://example.com"
          className="border p-2 w-full"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 cursor-pointer">
          Add Bookmark
        </button>
      </form>

      <ul className="space-y-2">
        {bookmarks.map((b) => (
          <li key={b.id} className="border p-2 rounded space-y-2">
            {editId === b.id ? (
              <form action={updateBookmark} method="post" className="space-y-2">
                <input type="hidden" name="id" value={b.id} />
                <input
                  type="text"
                  name="title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="border p-1 w-full"
                />
                <input
                  type="url"
                  name="url"
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  className="border p-1 w-full"
                />
                <div className="flex space-x-2">
                  <button type="submit" className="text-green-600">
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditId(null)}
                    className="text-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex justify-between items-center">
                <a
                  href={b.url}
                  className="text-blue-600"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {b.title}
                </a>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(b)} className="text-yellow-600">
                    Edit
                  </button>
                  <form action={deleteBookmark} method="post">
                    <input type="hidden" name="id" value={b.id} />
                    <button type="submit" className="text-red-500">
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
