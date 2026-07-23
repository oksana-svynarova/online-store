import { notFound } from "next/navigation";
import { getOneProduct } from "@/lib/api/products/products";
import Image from "next/image";
import Button from "@/components/Button";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";

type Props = Readonly<{
  params: Promise<{
    id: string;
  }>;
}>;

export default async function Page({ params }: Props) {
  const { id } = await params;
  const book = await getOneProduct(id);

  if (!book) {
    notFound();
  }
  return (
    <main className="py-5">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Catalog", href: "/catalog" },
          { label: book.title },
        ]}
      />
      <section className="flex flex-col justify-center items-center md:flex-row md:items-stretch gap-12 py-5">
        <div className="relative h-[330px] w-[212px] shrink-0 lg:h-[660px] lg:w-[424px]">
          <Image
            src={book.imageUrl}
            alt={book.title}
            fill
            className="rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl lg:text-4xl font-semibold">
            {book.title}
          </h1>
          <p>AUTHOR: {book.author}</p>
          <p className="max-w-xl">
            DESCRIPTION: {book.description}
          </p>
          {book.stock === 0 ? (
            <p className="text-red-500 font-medium">
              Out of Stock
            </p>
          ) : (
            <p className="text-teal-500 font-medium">
              In Stock
            </p>
          )}
          <p className="text-lg leading-7 text-orange-500 font-semibold mt-auto">
            ${Number(book.price).toFixed(2)}
          </p>
          <Button>Add to Cart</Button>
        </div>
      </section>
    </main>
  );
}
