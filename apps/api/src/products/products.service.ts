import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateProductDto) {
    return this.prisma.client.product.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.client.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findOne(id: string) {
    const product =
      await this.prisma.client.product.findUnique({
        where: {
          id,
        },
      });
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    return product;
  }

  update(id: string, data: UpdateProductDto) {
    return this.prisma.client.product.update({
      where: {
        id,
      },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.client.product.delete({
      where: {
        id,
      },
    });
  }
}
