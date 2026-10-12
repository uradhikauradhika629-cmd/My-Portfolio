import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Radhika Portfolio",
  description: "Radhika's personal portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/" className="logo">
            Radhika
          </Link>

          <div className="nav-links">
            <Link href="/">Home</Link>

            <Link href="/student-details">
              Student Details
            </Link>

            <Link href="/contact">
              Contact
            </Link>
          </div>
        </nav>

        {children}

        <footer>
          <p>© 2026 Radhika | My Portfolio</p>
        </footer>
      </body>
    </html>
  );
}