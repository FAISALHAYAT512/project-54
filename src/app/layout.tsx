import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Famous Pakistani Dishes",
  description: "Explore the most delicious traditional dishes of Pakistan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50">
        <header className="bg-green-800 text-white p-5 shadow-lg">
          <nav className="flex justify-center gap-6 text-lg font-semibold">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/dishes">Dishes</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-900 text-white text-center py-5 mt-10">
          🍴 Famous Pakistani Dishes © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
