import { NODE_ENV, PORT } from "./config";
import express, { Router } from "express";
import { PostRouter } from "./features/posts/post.router"
import cors from "cors";
import { PostController } from "./features/posts/post.controller";
import {errorsMiddleware} from "./middlewares/errorsMiddleware"
import { PostService } from "./features/posts/post.service";

const app = express();
app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
    return res.send("Mundo!!!");
});

const apiRouter = Router();
app.use("/api", apiRouter);

const postService = new PostService();

const postController = new PostController(postService);

const postRouter = new PostRouter(postController);
apiRouter.use(postRouter.router);

app.use(errorsMiddleware);

if (NODE_ENV !== "production") {
    app.listen(1234, () => {
    console.log(`Server is running on http://localhost:` + PORT);
});
}

export default app;
