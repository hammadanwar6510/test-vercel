import { GoogleOAuthProvider } from "@react-oauth/google";
import "../styles/App.scss";
import Head from "next/head";
import { useEffect } from "react";
import { ToastContainer } from "react-toastify";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min");
  }, []);
  const Client_ID =
    "145915776419-aav7ro5arr9922gq33drdookjt4ekpsm.apps.googleusercontent.com";
  // console.log("++++++++++++", yesss)
  return (
    <>
      <GoogleOAuthProvider clientId={Client_ID}>
        <Head>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, maximum-scale=1"
          />
        </Head>
        <ToastContainer />
        <Component {...pageProps} />
      </GoogleOAuthProvider>
    </>
  );
}
