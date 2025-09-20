import { db } from "@/db";
import { posts } from "@/db/schema";

interface CreatePostRequest {
    title?: string;
    content?: string;
    userId?: number;
}

export async function POST(request: Request) {
    try {
        const body: CreatePostRequest = await request.json();
        const { title, content, userId } = body;

        if (!title || !content || !userId) {
            return Response.json(
                { error: "title content userId are require" },
                { status: 500 }
            );
        }

        const [newPost] = await db
            .insert(posts)
            .values({ title, content, userId })
            .returning();

        return Response.json(newPost, { status: 201 });
    } catch (error) {
        console.log(error);
        return Response.json(
            { error: "Failed to create post" },
            { status: 500 }
        );
    }
}
