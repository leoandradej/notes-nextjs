import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <nav>
          <Link href="/">Home</Link>
          {" | "}
          <Link href="/notes">Notes</Link>
          {" | "}
          <Link href="/notes/new">Create New</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
