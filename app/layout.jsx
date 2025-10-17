import "./globals.css";

export const metadata = {
  title: "Umsang Visualizer",
  description: "See Umsang products in your room"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="max-w-6xl mx-auto p-4">
          <header className="flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold">Umsang</h1>
            <nav className="space-x-4">
              <a className="hover:underline" href="/">Home</a>
              <a className="hover:underline" href="/visualize">Visualize</a>
            </nav>
          </header>
          {children}
          <footer className="text-xs text-gray-500 py-8">© {new Date().getFullYear()} Umsang</footer>
        </div>
      </body>
    </html>
  );
}
