import '../public/src/style.css';
import './shell.css';
export const metadata = {
  title: 'FabReady 5 — Software & AI Engineering Academy',
  description: 'Learn software engineering, AI, data science and semiconductor applications from zero through professional projects.',
};
export const viewport = { colorScheme: 'dark', themeColor: '#101923' };
export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
