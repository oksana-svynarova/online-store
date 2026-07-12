import { getAllProducts } from "@online-store/database";

export default async function Home() {
  const products = await getAllProducts();

  return (
    <main>
      <h1>Online Store</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>{product.author}</p>
          <p>${product.price.toString()}</p>
        </div>
      ))}
    </main>
  );
}
