import BookList from "@/components/BookList";

export default function Home() {
  return (
    <main>
      <section className="py-20">
        <h2 className="text-4xl font-semibold mb-13">
          Best Seller Books
        </h2>
        <BookList />
      </section>
    </main>
  );
}
