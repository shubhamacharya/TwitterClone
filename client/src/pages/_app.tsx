import "@/styles/globals.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Inter } from "next/font/google";
import type { AppProps } from "next/app";
import {Toaster} from "react-hot-toast"
const inter = Inter({ subsets: ["latin"] });

export default function App({ Component, pageProps }: AppProps) {

  return <div className={inter.className}>
    <GoogleOAuthProvider clientId={"939657349414-a2nodbvl33fhe4gpcm28o3deuce3b10c.apps.googleusercontent.com"}>
      <Component {...pageProps} />
      <Toaster/>
    </GoogleOAuthProvider>
  </div>;
}
