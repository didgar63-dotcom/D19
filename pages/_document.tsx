import Document, { Html, Head, Main, NextScript } from 'next/document'
export default class MyDocument extends Document { render(){ return (
  <Html lang='fa' dir='rtl'>
    <Head>
      <link rel='preconnect' href='https://cdn.jsdelivr.net' />
      <link href='https://cdn.jsdelivr.net/gh/rastikerdar/vazir-font@v30.1.0/dist/font-face.css' rel='stylesheet' />
      <meta name='theme-color' content='#2b0f3a' />
    </Head>
    <body><Main /><NextScript /></body>
  </Html>
)}}
