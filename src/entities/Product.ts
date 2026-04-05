import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column("text")
  description!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price!: number;

  // We'll store an array of Cloudinary URLs for the "Sleek" gallery
  @Column("simple-array")
  images!: string[];

  @Column({ nullable: true })
  yarnType!: string; // e.g., "Organic Cotton", "Merino Wool"

  @Column({ nullable: true })
  colorPalette!: string; // e.g., "Autumn Earth", "Sage Green"

  @Column({ default: true })
  isAvailable!: boolean;

  @Column({ default: false })
  isCustomizable!: boolean; // For guest custom-order requests

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}