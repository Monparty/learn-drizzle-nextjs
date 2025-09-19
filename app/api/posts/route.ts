import { db } from "@/db";
import { posts } from "@/db/schema";
import { eq } from "drizzle-orm";

interface CreatePostRequest {
    title?: string;
    content?: string;
    userId?: number;
}

export async function POST(request: Request) {
    const body: CreatePostRequest = await request.json();

    // https://www.youtube.com/watch?v=wLNLNqVHi-g&t=769s     43:37


    const { name, email } = await request.json();
    try {
        const [newUser] = await db
            .insert(users)
            .values({ name, email })
            .returning();

        if (!newUser) {
            return Response.json(
                { error: "Failed to create users" },
                { status: 500 }
            );
        }
        return Response.json(newUser);
    } catch (error) {
        console.log(error);
        return Response.json(
            { error: "Failed to create users" },
            { status: 500 }
        );
    }
}
