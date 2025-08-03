"use client";
import React, { useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Header from "@/components/custom/Header";
import { MessagesContext } from "@/context/MessagesContext";
import { UserDetailContext } from "@/context/UserDetailContext";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { useConvex } from "convex/react";
import { api } from "@/convex/_generated/api";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSideBar from "@/components/custom/AppSideBar";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ActionContext } from "@/context/ActionContext";

function Provider({ children }) {
  const [messages, setMessages] = useState();
  const [userDetail, setUserDetail] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const convex = useConvex();
  const [action,setAction]=useState();

  const fetchUser = async () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    const user = JSON.parse(storedUser);
    if (!user?.email) return;

    try {
      const result = await convex.query(api.users.GetUser, {
        email: user.email,
      });
      setUserDetail(result);
      localStorage.setItem("user", JSON.stringify(result));
    } catch (err) {
      console.error("Failed to fetch user:", err);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLoadingUser(false);
      return;
    }

    const user = JSON.parse(storedUser);
    if (!user?.email) {
      setLoadingUser(false);
      return;
    }

    (async () => {
      await fetchUser();
      setLoadingUser(false);
    })();
  }, []);

  // 🔁 Re-fetch user on custom login event (when user logs in via SignInDialog)
  useEffect(() => {
    const handleLogin = async () => {
      await fetchUser();
    };

    window.addEventListener("user-logged-in", handleLogin);
    return () => {
      window.removeEventListener("user-logged-in", handleLogin);
    };
  }, []);

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_AUTH_CLIENT_ID_KEY}>
      <PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID }}>
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
          <MessagesContext.Provider value={{ messages, setMessages }}>
            <ActionContext.Provider value={{action,setAction}}>
            <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
              {!loadingUser && (
                <div className="flex h-screen overflow-hidden">
                  <SidebarProvider defaultOpen={false}>
                    <AppSideBar />
                    <div className="flex flex-col flex-1 min-w-0">
                      <Header />
                      <main className="flex-1 overflow-auto p-5">{children}</main>
                    </div>
                  </SidebarProvider>
                </div>
              )}
            </NextThemesProvider>
            </ActionContext.Provider>
          </MessagesContext.Provider>
        </UserDetailContext.Provider>
      </PayPalScriptProvider>
    </GoogleOAuthProvider>
  );
}

export default Provider;
