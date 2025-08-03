import { Toaster } from "sonner";
import ConvexClientProvider from "./ConvexClientProvider";
import "./globals.css";
import Provider from "./provider";



export const metadata = {
  title: "BoltX",
  description: "Boltx For Making Websites In Real Time",
  icons: {
    icon: "/logo.png", 
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        >
          <ConvexClientProvider>
        <Provider>
        
        {children}
        <Toaster/>
        </Provider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
