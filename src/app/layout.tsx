'use client';
import { Providers } from '@/RTKStore/Providers';
import AuthGuard from '@/authGuard';
import '@/style/globals.css';

// export const metadata = {
//   title: 'Naxi.ae',
//   description: 'Official Site',
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthGuard>
            {children}
          </AuthGuard>
        </Providers>
      </body>
    </html>
  );
}


