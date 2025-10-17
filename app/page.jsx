export default function Home() {
  return (
    <main className="space-y-8">
      <section className="rounded-2xl p-8 bg-white shadow">
        <h2 className="text-2xl font-bold mb-2">Welcome to Umsang</h2>
        <p className="text-gray-600">
          Upload a photo of your room and let AI place our decor to see how it looks.
        </p>
        <div className="mt-6 flex gap-4">
          <a href="/visualize" className="px-4 py-2 rounded bg-black text-white">Visualize your room</a>
          <a href="https://umsang.com" className="px-4 py-2 rounded border">Explore products</a>
        </div>
      </section>
    </main>
  );
}
