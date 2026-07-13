import BookCard from "../BookCard";
import { getAllProducts } from "@online-store/database";

export default async function BookList() {
  const books = await getAllProducts();

  return (
    <section className="flex flex-wrap gap-7 justify-center">
      {books.map((book) => (
        <BookCard
          key={book.id}
          imageUrl={book.imageUrl}
          title={book.title}
          author={book.author}
          price={book.price.toNumber()}
        />
      ))}
    </section>
  );
}
