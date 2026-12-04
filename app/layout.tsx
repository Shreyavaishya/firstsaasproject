import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://trypixora.vercel.app'),
  title: 'Pixora | Resize Images & Compress Videos Online',
  description: 'Resize images for Instagram, YouTube, Facebook and X, and compress videos online with Pixora. Upload once, export for multiple platforms. Free to start.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Pixora | Resize Images & Compress Videos Online',
    description: 'Upload once. Get it sized for every platform.',
    siteName: 'Pixora',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Pixora | Resize Images & Compress Videos Online',
    description: 'Upload once. Get it sized for every platform.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider prefetchUI={false} appearance={{
      variables: {
        colorPrimary: '#c2410c', colorBackground: '#faf8f5',
        colorForeground: '#18181b', colorMuted: '#f0ede7',
        colorMutedForeground: '#716b65', colorInput: '#faf8f5',
        colorInputForeground: '#18181b', colorBorder: '#e3ddd4',
        borderRadius: '0.625rem', colorScheme: 'light',
      },
      elements: {
        navbar: { backgroundColor: '#f0ede7' },
        navbarButton: { '&[data-active=true]': { backgroundColor: '#f5e5d6', color: '#9a3412' } },
        pageScrollBox: { backgroundColor: '#faf8f5' },
        card: { backgroundColor: '#faf8f5' },
        cardBox: { backgroundColor: '#faf8f5' },
      },
    }}>
      <html lang="en"><body className={inter.className}>{children}</body></html>
    </ClerkProvider>
  );
}
