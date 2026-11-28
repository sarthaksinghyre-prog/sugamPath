import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"SugamPath — Accessible streets. Better cities.",description:"A community-powered accessibility intelligence platform."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
