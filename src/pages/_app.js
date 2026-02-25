// Root application component. Wraps all pages with a common Layout.
import '@/styles/globals.css';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
