import Topbar from '@/components/Topbar';
import '@/styles/globals.css';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Topbar />
        <div className="mx-auto max-w-6xl p-6">{children}</div>
      </body>
    </html>
  );
}
