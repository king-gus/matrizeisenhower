/** Amazon Associates tag (Amazon.com.br). Override with env if needed. */
export const AMAZON_ASSOCIATE_TAG_FALLBACK = "portaldacasa-20" as const;

export const AMAZON_ASSOCIATE_TAG =
  process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG?.trim() ||
  process.env.AMAZON_ASSOCIATE_TAG?.trim() ||
  AMAZON_ASSOCIATE_TAG_FALLBACK;

export const AMAZON_STORE_HOST = "www.amazon.com.br" as const;

export type AmazonProduct = {
  asin: string;
  title: string;
  why: string;
};

/** Curated picks with editorial context for matrix users, not a shop page. */
export const AFFILIATE_PRODUCTS: readonly AmazonProduct[] = [
  {
    asin: "8576840626",
    title: "Os 7 Hábitos das Pessoas Altamente Eficazes",
    why: "É o livro que popularizou a matriz urgente × importante. Vale se você quiser o raciocínio completo por trás dos quatro quadrantes.",
  },
  {
    asin: "8543102146",
    title: "Essencialismo",
    why: "Ajuda a proteger o quadrante Agendar: o que importa de verdade, sem a pressão do urgente.",
  },
  {
    asin: "8550807567",
    title: "Hábitos Atômicos",
    why: "Bom pra transformar a revisão da matriz em rotina: pequeno, repetível, sem drama.",
  },
  {
    asin: "6555641231",
    title: "A única coisa",
    why: "Empurra você a escolher uma prioridade de verdade no Q2, em vez de encher a matriz de tarefas médias.",
  },
  {
    asin: "8550802328",
    title: "Trabalho Focado",
    why: "Combina com Eliminar e Agendar: menos distração rasa, mais bloco de tempo pro que importa.",
  },
] as const;

export function amazonProductUrl(asin: string, tag = AMAZON_ASSOCIATE_TAG): string {
  const params = new URLSearchParams({ tag });
  return `https://${AMAZON_STORE_HOST}/dp/${asin}?${params.toString()}`;
}

/** Official Amazon product image by ASIN (Associates-safe cover CDN). */
export function amazonCoverUrl(asin: string): string {
  return `https://m.media-amazon.com/images/P/${asin}.01.LZZZZZZZ.jpg`;
}
