export class CreateProductDto {
  title!: string;
  author!: string;
  description?: string;
  imageUrl!: string;
  price!: number;
  stock?: number;
}
