import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, type Relation } from "typeorm";
import { Order } from "./Order";
import { Product } from "./Product";

@Entity("order_items")
export class OrderItem {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne("Order", "items")
    order!: Relation<Order>;

    @ManyToOne(() => Product)
    product!: Product;

    @Column({ default: 1 })
    quantity!: number;

    @Column("decimal", { precision: 10, scale: 2 })
    priceAtPurchase!: number; // Snapshot of price in case you change it later

    @Column({ type: "text", nullable: true })
    customizationNotes!: string; // e.g., "Please make this in Sage Green instead of Blue"
}