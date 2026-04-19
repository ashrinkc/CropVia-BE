import { ListingPrice } from "src/pricing/pricing.entity";
import { Product } from "src/product/product.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class FarmerListing {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  farmerId!: number;

   @Column()
  productName!: string;

//   @ManyToOne(() => Product)
//   product!: Product;

    @OneToMany(() => ListingPrice, (price) => price.listing)
    prices!: ListingPrice[];

  @Column()
  unit!: string;

  @Column()
  availableQuantity!: number;

  @Column({ default: 'ACTIVE' })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;
}