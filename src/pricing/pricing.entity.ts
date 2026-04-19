import { FarmerListing } from "src/listing/listing.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ListingPrice {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => FarmerListing, (listing) => listing.prices)
listing!: FarmerListing;

  @Column('float')
  price!: number;

  @Column()
  startDate!: Date;
}