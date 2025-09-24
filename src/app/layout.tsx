import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Stylish Site",
  description: "Modern Next.js site with Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-gray-900">

        {/* Navbar */}
        <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="font-bold text-lg tracking-wide">✨ MySite</h1>
            <div className="space-x-6 font-medium">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Main */}
        <main className="flex-grow container mx-auto px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-4 shadow-inner">
          <p>© {new Date().getFullYear()} My Stylish Site. All Rights Reserved.</p>
        </footer>

      </body>
    </html>
  );
}
