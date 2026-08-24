import "./globals.css";

export const metadata = {
  title: "Student Result System",
  
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 min-h-screen text-slate-800">{children}</body>
    </html>
  );
}