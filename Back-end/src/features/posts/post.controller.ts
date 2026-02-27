import {Request, Response} from "express"
import Boom from "@hapi/boom"
import { PostService } from "./post.service";
import { Post } from "./post.types";

export class PostController {

    private postServive: PostService;
    constructor(postServive: PostService) {
        this.postServive = postServive
    }

    getPosts = (req: Request , res: Response) => {
        const posts = this.postServive.getPosts();
        return res.json(posts)

    };

    createPost = (req: Request , res: Response) => {
        const {imageUrl, title, description} = req.body;

        if(imageUrl === undefined) {
            throw Boom.badRequest("Image Url is required")
        }

        if(title === undefined) {
            throw Boom.badRequest("Title is required")
        }

        if(description === undefined) {
            throw Boom.badRequest("Description is required")
        }

        const post = this.postServive.createPost({
            imageUrl,
            title,
            description
        });

        const newPost: Post = {
            id: new Date().getTime().toString(),
            imageUrl,
            title,
            description
        }

        return res.json(post);

    };

    deletePost = (req: Request , res: Response) => {
        const { id } = req.params;
        this.postServive.deletePost(String(id));
        return res.send("Delete posts");

    };
}