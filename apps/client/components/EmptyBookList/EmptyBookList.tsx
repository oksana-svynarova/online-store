import EmptyIMG from "@/components/icons/empty.svg";

export default function EmptyBookList() {
  return (
    <section className="flex flex-col items-center justify-center h-full gap-5 py-10">
      <EmptyIMG />
      <h2 className="text-2xl lg:text-4xl font-semibold">
        No books found
      </h2>
      <p>There are no books available at the moment.</p>
    </section>
  );
}
