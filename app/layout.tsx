export const metadata = {
  title: "SOUTHGRAND INT'L HOTEL | Premium Hotel in Ota, Ogun State | From ₦19,000",
  description: "Book SOUTHGRAND INT'L HOTEL in Ota, Ogun State. International standard rooms from ₦19,000/night with free breakfast, WiFi, pool & parking. Free cancellation. Call 0803 309 0350",
  keywords: "Ota hotel, Ogun State accommodation, international hotel Nigeria, affordable luxury hotel",
  openGraph: {
    title: "SOUTHGRAND INT'L HOTEL",
    description: "International Comfort in the Heart of Ogun State — from ₦19,000/night",
    images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"],
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}