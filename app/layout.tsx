import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Appbar from "./Components/Appbar";
import Provider from "./Provider";


export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body>
        <Provider>
          <Appbar />
          {children}
        </Provider>
      </body>
    </html>
  );
}
