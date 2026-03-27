// app/layout.js
import '../styles/globals.css';

export const metadata = {
  title: 'Worcspace — Knowledge Base',
  description: 'AI-powered workspace platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
