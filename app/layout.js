import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "My Personal Portfolio Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <h2>My Portfolio</h2>
          <Link href="/">Home</Link>{" "}
          <Link href="/about">About</Link>{" "}
          <Link href="/skills">Skills</Link>{" "}
          <Link href="/projects">Projects</Link>{" "}
          <Link href="/experience">Experience</Link>{" "}
          <Link href="/contact">Contact</Link>
        </nav>

        {children}

        <footer>
          <p>© 2026 My Portfolio. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}