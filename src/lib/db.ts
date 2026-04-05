import { Order } from "@/entities/Order";
import { OrderItem } from "@/entities/OrderItem";
import { Product } from "@/entities/Product";
import "reflect-metadata";
import { DataSource } from "typeorm";

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
    throw new Error("DATABASE_URL is not defined in the environment variables");
}

export const AppDataSource = new DataSource({
    type: "postgres",
    url: dbUrl,
    synchronize: false,
    // synchronize: process.env.NODE_ENV === "development",
    logging: process.env.NODE_ENV === "development",
    entities: [Product, Order, OrderItem],
    // Automatically handle SSL for production (Supabase)
    ssl: dbUrl.includes("supabase") ? { rejectUnauthorized: false } : false,
});

// Singleton to prevent multiple connections in Next.js HMR
export const getDb = async () => {
    if (!AppDataSource.isInitialized) {
        try {
            await AppDataSource.initialize();
            console.log("▲ TypeORM: Database connection established");
        } catch (error) {
            console.error("▼ TypeORM: Database connection failed", error);
        }
    }
    return AppDataSource;
};