import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1e3a5f",
};

export const metadata: Metadata = {
  title: "iXây.vn — Dự toán xây dựng từ bản vẽ PDF trong 60 giây",
  description: "AI đọc bản vẽ PDF, tính dự toán nhà phố 1–7 tầng chuẩn TT 12/2021. Xuất Excel 16 sheet. Chỉ 1.000.000đ/bản vẽ.",
  keywords: ["dự toán xây dựng", "giá xây nhà", "phần mềm dự toán", "bản vẽ PDF", "nhà phố Lâm Đồng", "ixay"],
  authors: [{ name: "CNCT Viettel Lâm Đồng" }],
  creator: "iXây.vn",
  publisher: "Viettel CNCT",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "iXây",
  },
  openGraph: {
    title: "iXây.vn — Biết giá xây nhà trước khi đặt móng",
    description: "Upload bản vẽ PDF → AI phân tích → Excel dự toán trong 60 giây",
    url: "https://ixayvn.com",
    siteName: "iXây.vn",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "iXây.vn",
    description: "Dự toán xây dựng từ bản vẽ PDF trong 60 giây",
  },
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32" },
      { url: "/icons/icon-96.png", sizes: "96x96" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192" }],
    other: [{ rel: "mask-icon", url: "/icons/icon-512.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        {/* iOS PWA */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="iXây" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <link rel="apple-touch-startup-image" href="/icons/icon-512.png" />
        {/* MS Tile */}
        <meta name="msapplication-TileImage" content="/icons/icon-192.png" />
        <meta name="msapplication-TileColor" content="#1e3a5f" />
      </head>
      <body>
        {children}
        {/* Register Service Worker */}
        <Script id="sw-register" strategy="afterInteractive">{`
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
              navigator.serviceWorker.register('/sw.js')
                .then(r => console.log('SW registered'))
                .catch(e => console.log('SW error', e));
            });
          }
        `}</Script>
        {/* PWA Install Prompt */}
        <Script id="pwa-install" strategy="afterInteractive">{`
          let deferredPrompt;
          window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            const btn = document.getElementById('pwa-install-btn');
            if (btn) btn.style.display = 'flex';
          });
          window.installPWA = async () => {
            if (deferredPrompt) {
              deferredPrompt.prompt();
              const { outcome } = await deferredPrompt.userChoice;
              deferredPrompt = null;
            }
          };
        `}</Script>
      </body>
    </html>
  );
}
