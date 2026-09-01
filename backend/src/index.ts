import express from 'express';
import cors from 'cors';
import Boom from '@hapi/boom';
import { PORT } from './config/config';
import { errorHandler } from './middlewares/errorMiddleware';

const app = express();
app.use(cors());
app.use(express.json());

interface Post {
    id: string;
    name: string;
    imageUrl: string;
}

const posts: Post[] = [];

app.get('/api/posts', (req, res) => {
    return res.status(200).json(posts);
})

app.post('/api/posts', (req, res) => {
    const { name, imageUrl } = req.body;

    if (!name || !imageUrl) {
        throw Boom.badRequest('Se requiere un nombre y URL');
    }

    const newPost: Post = {
        id: Date.now().toString(),
        name,
        imageUrl,
    }

    posts.push(newPost);

    return res.status(201).json(newPost);
})

app.put('/api/posts/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
        throw Boom.badRequest('Se requiere un nombre');
    }

    const post = posts.find((post) => post.id === id);

    if (!post) {
        throw Boom.notFound('No se encontro el post');
    }

    post.name = name;

    return res.status(200).json(post);
})

app.delete('/api/posts/:id', (req, res) => {
    const { id } = req.params;

    const postIndex = posts.findIndex((post) => post.id === id);

    if (postIndex === -1) {
        throw Boom.notFound('No se encontro el Post');
    }

    posts.splice(postIndex, 1);

    return res.status(200).json({
        message: 'Se ha borrado el post',
    })
})


app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});