import { useState } from 'react';

interface PostFormProps {
    onCreate: (name: string, imageUrl: string) => Promise<void>;
}

function PostForm({onCreate}: PostFormProps) {
    const [name, setName] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !imageUrl) return;

        setSubmitting(true);
        try {
            await onCreate(name, imageUrl);

            setName('');
            setImageUrl('');
        } catch (error) {
            alert((error as Error).message);
        } finally {
            setSubmitting(false);
        }

    };

return (
  <form onSubmit={handleSubmit} className="flex flex-wrap items-center justify-center gap-3 mb-10">
    <input
       type="text"
       placeholder="Nombra a tu post"
       value={name}
       onChange={(e) => setName(e.target.value)}
       maxLength={20}
       className="w-56 rounded-lg border dark:border-border-night bg-surface dark:bg-surface-night px-3 py-2 text-sm  dark:text-ink-night placeholder:text-muted dark:placeholder:text-muted-night focus:outline-none focus:ring-2 focus:ring-pine dark:focus:ring-pine-night"
     />
    <input
       type="text"
       placeholder="Ponga aquí su URL"
       value={imageUrl}
       onChange={(e) => setImageUrl(e.target.value)}
       className="w-56 rounded-lg border dark:border-border-night bg-surface dark:bg-surface-night px-3 py-2 text-sm  dark:text-ink-night placeholder:text-muted dark:placeholder:text-muted-night focus:outline-none focus:ring-2 focus:ring-pine dark:focus:ring-pine-night"
     />
    <button
       type="submit"
       disabled={submitting}
       className="rounded-lg bg-pine dark:bg-pine-night px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-pine-dark dark:hover:bg-pine-night-dark disabled:opacity-50"
     >
      {submitting ? 'Procesando…' : 'Crear'}
    </button>
  </form>
);
}

export default PostForm;