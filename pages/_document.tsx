// Page _document.tsx - Configuration HTML de base
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Application de gestion d'étudiants" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
