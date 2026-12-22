import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BarberPro — Salon Management, Made Simple',
  description: 'Manage your barbershop with confidence. Customers, appointments, team, inventory and daily operations in one place.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar"><body>{children}</body></html>;
}
