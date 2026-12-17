import "./globals.css";


export const metadata = {
  title: "Smart Traveller | Your Perfect Travel Planning Site",
  description: "Smart Traveller helps you plan your perfect trip.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
