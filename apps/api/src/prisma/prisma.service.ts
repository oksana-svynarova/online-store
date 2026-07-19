import { Injectable } from "@nestjs/common";
import { prisma } from "@online-store/database";

@Injectable()
export class PrismaService {
  get client() {
    return prisma;
  }
}
