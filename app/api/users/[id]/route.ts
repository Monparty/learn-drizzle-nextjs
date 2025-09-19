import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

interface UpdateUserBody {
    name?: string;
    email?: string;
}

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);
        const [user] = await db
            .select()
            .from(users)
            .where(eq(users.id, id))
            .limit(1);

        if (!user) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }

        return Response.json(user);
    } catch (error) {
        console.log(error);
        return Response.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);
        const body: UpdateUserBody = await request.json();
        const { name, email } = body;

        if (!name && !email) {
            return Response.json(
                { error: "Name or email is required" },
                { status: 400 }
            );
        }

        const updateData: { name?: string; email?: string } = {};
        if (name) updateData.name = name;
        if (email) updateData.email = email;

        const [updateUser] = await db
            .update(users)
            .set(updateData)
            .where(eq(users.id, id))
            .returning();

        if (!updateUser) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }

        return Response.json(updateUser);
    } catch (error) {
        console.log(error);
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);
        const [deleteUser] = await db
            .delete(users)
            .where(eq(users.id, id))
            .returning();

        if (!deleteUser) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }

        return Response.json({ message: "User delete successfully" });
    } catch (error) {
        console.log(error);
        return Response.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
