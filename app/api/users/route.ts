import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
    try {
        const allUsers = await db
            .select({
                id: users.id,
                name: users.name,
            })
            .from(users)
            // .where(eq(users.id, 1));
        return Response.json(allUsers);
    } catch (error) {
        console.log(error);
        return Response.json(
            { error: "Failed to fetch users" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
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
