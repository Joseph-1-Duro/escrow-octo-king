import { karla } from "@/libs/font";
import '../styles/style.scss';
import ScrollToTop from "@/components/shared/ScrollToTop";
import BgShallow from "@/components/shared/BgShallow";


export const metadata = {
  title: "TrustMe",
  description: "Escrow Payment Gateway",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={karla.className}>
        <BgShallow />
        {children}
        <ScrollToTop/>
      </body>
    </html>
  );
}
