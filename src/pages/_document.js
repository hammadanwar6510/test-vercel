import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/landing/banner/bannerbg.webp"
        />
        <title>Crypto Basic</title>
        <meta
          name="description"
          content="zkop brings modular infrastructure, zero-fee cross-chain bridges, and built-in privacy toggles."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
