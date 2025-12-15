import GlobalAlert from "./_components/GlobalAlert";
import "./globals.css";
import ThemeProvider from "@/app/_components/ThemeProvider";

export const metadata = {
  title: "E-commerce App",
  description: "Frontend Assessment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider>
          <GlobalAlert />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
