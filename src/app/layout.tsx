import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "AppSphere",
  description: "Innovating the future of apps and technology.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white shadow-md">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-bold">AppSphere</h1>
            <ul className="flex space-x-6">
              <li><Link href="/" className="hover:text-gray-200">Home</Link></li>
              <li><Link href="/about" className="hover:text-gray-200">About</Link></li>
              <li><Link href="/contact" className="hover:text-gray-200">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto px-6 py-12">{children}</main>
        <footer className="bg-blue-600 text-white text-center py-4 mt-12">
          <p>© 2025 AppSphere. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
