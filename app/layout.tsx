import type { Metadata } from "next";
import "./globals.css";
import "./extra.css";
import "./admin.css";
import "./fonts.css";
import "./product.css";
import "./operations.css";
import "./account.css";
import "./account-extra.css";
import "./storefront.css";
import "./typography.css";
import "./detail-polish.css";
import "./home-polish.css";
import "./filters-polish.css";
import "./filters-extra.css";
import "./profile-media.css";
import "./loading.css";

export const metadata: Metadata = { title: "Bazar — Everything you love", description: "A modern multi-vendor marketplace for Bangladesh." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
