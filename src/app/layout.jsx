import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata = {
  title: "NebulaPress - Modern MDX Blog",
  description: "A beautiful MDX blog powered by Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
