import Navbar from "./components/Navbar";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <Navbar />
        {children}
        <footer className="border-t border-slate-200 bg-white py-6">
          &copy; {new Date().getFullYear()} BacaKampus. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
