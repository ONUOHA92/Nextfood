import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'NextFood Techumbre',
  description:
    'NextFood Techumbre is a food delivery platform that connects customers with local restaurants and food vendors. Our mission is to provide a seamless and convenient way for people to order their favorite meals online, while supporting local businesses and promoting culinary diversity.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className={`${poppins.className} min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
