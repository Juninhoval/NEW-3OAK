import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Three Oak Cabinetry | Orlando Custom Cabinetry',
  description: 'Luxury custom cabinetry, architectural millwork, kitchens, closets and built-ins in Orlando, Florida.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
