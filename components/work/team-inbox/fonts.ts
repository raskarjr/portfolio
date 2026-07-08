import { Inter, Poppins } from "next/font/google";

// The old Wati inbox was set in Poppins + Inter — loaded only on the
// case-study route, never on the rest of the site.
export const tiPoppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ti-poppins",
  display: "swap",
});

export const tiInter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ti-inter",
  display: "swap",
});
