import { getDb } from "@/lib/db";
// import { Product } from "@/entities/Product";

export default async function Home() {
  const db = await getDb();
  // const productRepository = db.getRepository(Product);

  // Since we aren't seeding, this will be an empty array []
  // const products = await productRepository.find();

  return (
    <main className="bg-earth-cream min-h-screen p-8">
      <h1 className="text-4xl font-serif text-earth-wood">Handcrafted Crochet</h1>
      <p className="text-earth-clay mt-2">Found {1} items in the boutique.</p>
    </main>
  );
}