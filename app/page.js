import Palette from '../components/Palette';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Generador de Paletas de Colores</title>
        <meta name="description" content="Una herramienta para diseñadores que buscan inspiración de colores" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <Palette />
      </main>
    </>
  );
}