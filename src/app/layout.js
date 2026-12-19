import { Barlow_Condensed, Inter,Outfit } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";


const inter=Inter({
  variable:"--font-inter",
  subsets:['latin']
})

const barlowCondensed=Barlow_Condensed({
  variable:"--font-barlow-condensed",
  subsets:["latin"],
    weight: ["400", "500", "600", "700"],
     display: "swap",
})

export const metadata = {
  title: "CueRank",
  description: "Your next shot. Your next Rank. ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <NavBar/>
        <main>
          {children}
        </main>
        <Footer/>
        </body>
    </html>
  );
}
