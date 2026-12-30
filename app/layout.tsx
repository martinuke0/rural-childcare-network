import './globals.css';

export const metadata = {
  title: 'Rural Childcare Network | Find Family Care',
  description: 'Connect parents with home-based childcare providers in rural areas where centers are scarce.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
