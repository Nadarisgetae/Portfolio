// pages/_app.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Root app wrapper — provides ThemeProvider for dark/light mode
// ─────────────────────────────────────────────────────────────────────────────

import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    // ThemeProvider from next-themes handles dark/light class on <html>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
