import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'A simple todo app',
};

// TODO: MUI ThemeProvider (see @mui/material-nextjs AppRouterCacheProvider) + nav bar
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
