import {
  Catch,
  ExceptionFilter,
  NotFoundException,
} from "@nestjs/common";
import { Prisma } from "@online-store/database";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError) {
    if (exception.code === "P2025") {
      throw new NotFoundException("Resource not found");
    }

    throw exception;
  }
}
