import BookCard from "../BookCard";
import { getAllProducts } from "@/lib/api/products/products";
import EmptyBookList from "../EmptyBookList";

export default async function BookList() {
  const books = await getAllProducts();

  if (books.length === 0) {
    return <EmptyBookList />;
  }

  return (
    <section className="flex flex-wrap gap-7 justify-center">
      {books.map((book) => (
        <BookCard
          key={book.id}
          id={book.id}
          imageUrl={book.imageUrl}
          title={book.title}
          author={book.author}
          price={Number(book.price)}
        />
      ))}
    </section>
  );
}
