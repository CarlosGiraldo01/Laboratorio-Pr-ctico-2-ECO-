import type { Post } from '../types/Post';

const API_URL = 'http://localhost:3001/api/posts';

export async function getPosts(): Promise<Post[]> {
    const res = await fetch(API_URL);

    if (!res.ok) {
        throw new Error('Ocurrio un error al tratar de obtener los post');
    };

    return res.json();
}

export async function createPost(name: string, imageUrl: string): Promise<Post> {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, imageUrl}),
    })

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Ocurrio un error al crear el post');
    }
    return res.json();
}

export async function updatePostName(id: string, name: string): Promise<Post> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type':'application/json'},
        body: JSON.stringify({ name }),
    })

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Ocurrio un error al actualizar el post');
    }

    return res.json();
}

export async function deletePost(id: string): Promise<void> {
const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
})

if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Ocurrio un error al tratar de eliminar el post');
}
}
