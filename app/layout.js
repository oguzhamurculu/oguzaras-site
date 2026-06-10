import "./globals.css";

export const metadata = {
  title: "Oğuz Aras Danışmanlık — SAT, AP, IB ve Üniversite Danışmanlığı",
  description:
    "2008'den bu yana SAT, AP ve IB sınav hazırlığında birebir ve grup formatında rehberlik. Doğru stratejiyle hedeflediğin skora ulaş.",
  keywords: ["SAT", "AP", "IB", "Digital SAT", "sınav hazırlığı", "üniversite danışmanlığı"],
  openGraph: {
    title: "Oğuz Aras Danışmanlık",
    description: "SAT, AP, IB ve üniversite sınav hazırlığında 2008'den bu yana.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
