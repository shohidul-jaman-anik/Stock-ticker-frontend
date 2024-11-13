import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Import Inter font */}
         <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
        <meta
          content="Figma UI kit designed to enhance the functionality of ChatGPT"
          name="TIKR SMBL"
        />
        <link rel="icon" href="/static/favicon.ico" />

        <meta content="TIKR SMBL" property="og:title" />
        <meta
          content="Figma UI kit designed to enhance the functionality of ChatGPT"
          property="og:description"
        />
        <meta content="%PUBLIC_URL%/fb-og-image.png" property="og:image" />
        <meta
          property="og:url"
          content="https://ui8.net/ui8/products/brainwave-ai-ui-design-kit"
        />
        <meta property="og:site_name" content="TIKR SMBL" />
        <meta content="TIKR SMBL" property="twitter:title" />
        <meta
          content="Figma UI kit designed to enhance the functionality of ChatGPT"
          property="twitter:description"
        />
        <meta
          content="%PUBLIC_URL%/twitter-card.png"
          property="twitter:image"
        />
        <meta property="og:type" content="Article" />
        <meta content="summary" name="twitter:card" />
        <meta name="twitter:site" content="@ui8" />
        <meta name="twitter:creator" content="@ui8" />
        <meta property="fb:admins" content="132951670226590" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}