import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, type Relation } from "typeorm";
import { OrderItem } from "./OrderItem";

@Entity("orders")
export class Order {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    customerEmail!: string;

    @Column({ nullable: true })
    customerName!: string;

    @Column("text")
    shippingAddress!: string;

    @Column("decimal", { precision: 10, scale: 2 })
    totalAmount!: number;

    // paymentMethod: 'online' (Razorpay/Stripe) or 'manual' (UPI/Bank)
    @Column({ type: "varchar", default: "manual" })
    paymentMethod!: string;

    @Column({ type: "varchar", default: "pending" })
    paymentStatus!: string; // pending, paid, verifying, failed

    @Column({ type: "varchar", default: "queued" })
    orderStatus!: string; // queued, making, shipped, delivered

    @Column({ nullable: true })
    transactionId!: string; // To store UPI Ref No or Gateway ID

    @OneToMany("OrderItem", (item: OrderItem) => item.order, { cascade: true })
    items!: Relation<OrderItem>[];

    @CreateDateColumn()
    createdAt!: Date;
}