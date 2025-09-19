// นำเข้า function และประเภทข้อมูลที่จำเป็นจาก drizzle-orm
import {
    pgTable,
    serial,
    varchar,
    timestamp,
    text,
    integer,
} from "drizzle-orm/pg-core";

// กำหนดโครงสร้างตาราง 'users' ในฐานข้อมูล PostgreSQL
export const users = pgTable("users", {
    // column id: เป็น primary key, ใช้ serial สำหรับการเพิ่มค่าอัตโนมัติ
    id: serial("id").primaryKey(),

    // column name: เก็บชื่อผู้ใช้, ความยาวสูงสุด 100 ตัวอักษร, ไม่สามารถเป็นค่าว่างได้
    name: varchar("name", { length: 100 }).notNull(),

    // column email: เก็บอีเมลผู้ใช้, ความยาวสูงสุด 100 ตัวอักษร, ไม่สามารถเป็นค่าว่างและต้องไม่ซ้ำกัน
    email: varchar("email", { length: 100 }).notNull().unique(),

    // column createdAt: เก็บเวลาที่สร้างบัญชีผู้ใช้, ค่าเริ่มต้นคือเวลาปัจจุบัน
    createdAt: timestamp("created_at").defaultNow(),
});

export const posts = pgTable("posts", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 200 }).notNull(),
    content: text("content").notNull(),
    userId: integer("user_id").references(() => users.id),
    createdAt: timestamp("created_at").defaultNow(),
});
