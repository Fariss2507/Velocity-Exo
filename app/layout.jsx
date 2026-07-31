import Providers from '../components/Providers';
import './globals.css';

export const metadata = {
  title: 'VELOCITY EXO — 8K Hypercar Fleet, Telemetry & Track Experience',
  description: 'World-class hypercar rental fleet, track test drives, and precision telemetry at Nürburgring, Monaco, Fuji Speedway, Le Mans & Yas Marina.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,600;0,700;0,800;1,800&family=Syne:wght@700;800&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
