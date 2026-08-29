import { useState, useEffect } from 'react';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import { getPosts, createPost, updatePostName, deletePost } from './services/postService';
import type { Post } from './types/Post';

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError ((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  // Genuinamente no entendí muy bien el pq pese a que funcione y pues sea así como se llama de forma normal 
  // la funcion me salta un error, según vi y lo que busque es una especie de alerta a través de la versión 
  // más resiente de ESLint, no daña nada pero al menos a mi me salta un error "Error: Calling setState synchronously within an effect can trigger...".
  // Dejo constancia de eso por las dudas D:

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreate = async (name: string, imageUrl: string) => {
    await createPost(name, imageUrl);
    await loadPosts();
  }

  const handleUpdateName = async (id: string, name: string) => {
    await updatePostName(id, name);
    await loadPosts();
  }

  const handleDelete = async (id: string) => {
    await deletePost(id);
    await loadPosts();
  }

return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-xl px-6 py-10 text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink dark:text-ink-night mb-10">
          🗣 FORO HUMILDE 🗣
        </h1>
        <h2 className="font-display text-xl font-medium tracking-tight text-ink dark:text-ink-night mb-10">
          "Expresa lo que quieras con nuestras limitadas opciones de título e imagen"🗿
        </h2>

        <PostForm onCreate={handleCreate} />

        {loading && <p className="text-muted mt-6 dark:text-muted-night">Cargando posts…</p>}
        {!loading && !error && (
          <PostList posts={posts} onUpdateName={handleUpdateName} onDelete={handleDelete} />
        )}
        {error && <p className="text-brick mt-6 dark:text-muted-night">{error}</p>}
      </div>
    </div>
  );
}


export default App;