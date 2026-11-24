import "./globals.css";
import ServiceNotice from "./components/ServiceNotice";
import { serviceCutoff } from "../lib/serviceAvailability";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hull Master",
  description: "Boat defect logging by discipline",
  manifest: "/manifest.webmanifest",
  applicationName: "Hull Master",
  appleWebApp: {
    capable: true,
    title: "Hull Master",
    statusBarStyle: "black-translucent"
  },
  icons: {
    icon: [{ url: "/robertson-caine-logo-transparent.png", type: "image/png" }],
    apple: [{ url: "/robertson-caine-logo-transparent.png", type: "image/png" }]
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071b2e"
};

export default function RootLayout({ children }) {
  const cutoff = serviceCutoff();

  return (
    <html lang="en">
      <body>
        <ServiceNotice cutoff={cutoff} initiallyDiscontinued={Date.now() >= cutoff}>
          {children}
        </ServiceNotice>
      </body>
    </html>
  );
}
