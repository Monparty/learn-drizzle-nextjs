import { db } from "@/db";
import { posts, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);

        const [result] = await db
            .select({
                posts: posts,
                users: {
                    id: users.id,
                    name: users.name,
                    email: users.email,
                },
            })
            .from(posts)
            .leftJoin(users, eq(posts.userId, users.id))
            .where(eq(posts.id, id))
            .limit(1);

        if (!result) {
            return Response.json({ error: "Post not found" }, { status: 404 });
        }
        return Response.json(result);
    } catch (error) {
        console.log("error", error);
        return Response.json(
            { error: "Internal sever error" },
            { status: 500 }
        );
    }
}
