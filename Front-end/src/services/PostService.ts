import axios from 'axios';
import type { PostType } from '../types/PostType';

export const getPosts = async () => {
    const response = await axios.get(`http://localhost:1234/api/posts`);
    const postsData = await response.data

    const posts : PostType[] = []
    postsData.forEach(postData => {
        const post : PostType = {
            id: postData.id,
            title: postData.title,
            imageUrl: postData.imageUrl,
            description: postData.description
        }
        posts.push(post)
    });
    return posts
}

export const createPost = async (title: string, imageUrl: string, description: string) => {

    const post: PostType = {
        id: "",
        title: title,
        imageUrl: imageUrl,
        description: description
    }

    const response = await axios.post(`http://localhost:1234/api/posts/`, post);
    const postCreated = await response.data
    return postCreated
}

export const deletePostById = async (id: string) => {
    const response = await axios.delete(`http://localhost:1234/api/posts/${id}`);
    const postDeleted = await response.data
    return postDeleted
}

