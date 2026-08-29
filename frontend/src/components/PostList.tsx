import { useState } from 'react';
import type { Post } from '../types/Post';

interface PostListProps {
  posts: Post[];
  onUpdateName: (id: string, name: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function PostList({ posts, onUpdateName, onDelete }: PostListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const startEditing = (post: Post) => {
    setEditingId(post.id);
    setEditValue(post.name);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValue('');
  };

  const saveEdit = async (id: string) => {
    if (!editValue) return;
    await onUpdateName(id, editValue);
    setEditingId(null);
  };

  if (posts.length === 0) {
    return <h2 className="text-muted dark:text-muted-night">No hay posts todavía. ¿Por qué no creas algo?</h2>;
  }

  return (
    <ul className="flex flex-col gap-6">
      {posts.map((post) => (
        <li
          key={post.id}
          className="overflow-hidden rounded-2xl border border-border dark:border-border-night bg-surface dark:bg-surface-night shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="p-3">
            <img
              src={post.imageUrl}
              alt={post.name}
              className="h-120 w-full rounded-xl bg-paper dark:bg-paper-night object-cover object-top"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://c.tenor.com/3SRxHYAlchIAAAAd/tenor.gif';
              }}
            />
          </div>

          {editingId === post.id ? (
            <div className="flex flex-wrap items-center justify-center gap-3 p-5">
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                maxLength={20}
                className="w-56 rounded-lg border border-pine dark:border-pine-night bg-surface dark:bg-surface-night px-3 py-2 text-ink dark:text-ink-night focus:outline-none focus:ring-2 focus:ring-pine dark:focus:ring-pine-night"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => saveEdit(post.id)}
                  className="rounded-lg bg-pine dark:bg-pine-night px-4 py-2 text-sm font-medium text-white hover:bg-pine-dark dark:hover:bg-pine-night-dark"
                >
                  Guardar
                </button>
                <button
                  onClick={cancelEditing}
                  className="rounded-lg border border-border dark:border-border-night px-4 py-2 text-sm font-medium text-muted dark:text-muted-night hover:bg-paper dark:hover:bg-paper-night"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <h3 className="font-display text-xl font-semibold text-ink dark:text-ink-night truncate text-left">
                &quot;{post.name}&quot;
              </h3>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => startEditing(post)}
                  className="rounded-lg border border-border dark:border-border-night px-4 py-2 text-sm font-medium text-ink dark:text-ink-night hover:bg-paper dark:hover:bg-paper-night"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(post.id)}
                  className="rounded-lg bg-brick dark:bg-brick-night px-4 py-2 text-sm font-medium text-white hover:bg-brick-dark dark:hover:bg-brick-night-dark"
                >
                  Eliminar
                </button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default PostList;