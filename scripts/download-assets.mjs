import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  {
    url: "https://images.prismic.io/ilcapo-augexp/acELupGXnQHGY2BO_BUCCELLATI_03.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/buccellati-hero.jpg",
  },
  {
    url: "https://www.ilcapoproduction.com/logo-anim-new.png",
    file: "public/images/mosaico/logo-anim-new.png",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc8JGXnQHGY2P3_TABI_05.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-01-tabi.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc8pGXnQHGY2P5_WEBUILD_09.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-02-webuild.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc7pGXnQHGY2P0_ITV_02.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-03-juventus.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc8ZGXnQHGY2P4_VALENTINO_01.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-04-valentino.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/aeCbU51ZCF7ETPQG_YSL1.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-05-ysl.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acELupGXnQHGY2BO_BUCCELLATI_03.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-06-mosaico.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc7JGXnQHGY2Py_GUCCI_MAKETHESTRANGEBEAUTIFUL_02.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-07-gucci-strange.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc65GXnQHGY2Px_GUCCI_MAISONDELAMOUR_01.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-08-gucci-amour.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc7ZGXnQHGY2Pz_GUCCI_NOTESONGUCCI_03.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-09-gucci-notes.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc6ZGXnQHGY2Pu_BOTTURA_01.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-10-bottura.jpg",
  },
  {
    url: "https://images.prismic.io/ilcapo-augexp/acEc75GXnQHGY2P1_MASSETO_03.jpg?auto=format,compress&q=90",
    file: "public/images/mosaico/menu-11-masseto.jpg",
  },
  {
    url: "https://www.ilcapoproduction.com/favicon/favicon-32x32.png",
    file: "public/seo/favicon-32x32.png",
  },
  {
    url: "https://www.ilcapoproduction.com/favicon/apple-touch-icon.png",
    file: "public/seo/apple-touch-icon.png",
  },
];

async function download({ url, file }) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed ${response.status} ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  const target = path.resolve(file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, buffer);
  return { file, bytes: buffer.length };
}

const results = [];
for (let index = 0; index < assets.length; index += 4) {
  const batch = assets.slice(index, index + 4);
  results.push(...(await Promise.all(batch.map(download))));
}

console.table(results);
