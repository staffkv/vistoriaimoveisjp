import type { Metadata } from 'next';
import { siteName, siteUrl } from '@/lib/site';

export interface ServicePageData {
  path: string;
  cardTitle: string;
  cardDescription: string;
  seoTitle: string;
  metaDescription: string;
  heading: string;
  headingAccent: string;
  intro: string;
  sectionTitle: string;
  sectionIntro: string;
  inspectionItems: string[];
  whatsappText: string;
  faqs: { question: string; answer: string }[];
}

export const servicePages: Record<
  'newProperty' | 'prePurchase' | 'postWork',
  ServicePageData
> = {
  newProperty: {
    path: '/vistoria-imovel-novo',
    cardTitle: 'Imóvel novo / entrega das chaves',
    cardDescription:
      'Registre as condições aparentes do apartamento ou casa antes de concluir o recebimento das chaves.',
    seoTitle: 'Vistoria de Imóvel Novo em João Pessoa',
    metaDescription:
      'Vistoria técnica de imóvel novo em João Pessoa antes do recebimento das chaves, com inspeção de elementos aparentes e registro fotográfico conforme o escopo contratado.',
    heading: 'Vistoria de imóvel novo',
    headingAccent: 'antes de receber as chaves.',
    intro:
      'A vistoria registra as condições aparentes e os elementos acessíveis do apartamento ou da casa na etapa de entrega, conforme o escopo contratado.',
    sectionTitle: 'O que pode ser observado na entrega do imóvel?',
    sectionIntro:
      'A inspeção é visual e considera os itens acessíveis definidos para o serviço. Os pontos observados são documentados para ajudar você a entender as condições encontradas.',
    inspectionItems: [
      'Pisos, revestimentos, pintura e forros',
      'Portas, janelas, esquadrias e fechaduras',
      'Tomadas e pontos elétricos acessíveis',
      'Torneiras, ralos e escoamento aparente',
      'Sinais visíveis de infiltração, umidade e fissuras',
      'Registro fotográfico das condições observadas',
    ],
    whatsappText:
      'Olá! Gostaria de solicitar um orçamento para vistoria de imóvel novo antes de receber as chaves.',
    faqs: [
      {
        question: 'Quando devo fazer a vistoria de imóvel novo?',
        answer:
          'Preferencialmente antes de concluir o recebimento das chaves, para que as condições aparentes identificadas sejam registradas no momento adequado.',
      },
      {
        question: 'O que é verificado na vistoria de entrega?',
        answer:
          'São observados os elementos aparentes e acessíveis previstos no escopo, como acabamentos, esquadrias, pontos elétricos acessíveis, torneiras, ralos e sinais visíveis de umidade ou fissuras.',
      },
      {
        question: 'A vistoria identifica problemas ocultos?',
        answer:
          'Não. A vistoria considera condições aparentes e elementos acessíveis. Ela não substitui ensaios, perícias ou avaliações específicas para investigar problemas ocultos.',
      },
    ],
  },
  prePurchase: {
    path: '/vistoria-pre-compra',
    cardTitle: 'Vistoria pré-compra',
    cardDescription:
      'Conheça e registre condições aparentes do imóvel antes de avançar na negociação.',
    seoTitle: 'Vistoria Pré-compra em João Pessoa',
    metaDescription:
      'Vistoria pré-compra de imóvel em João Pessoa: registro das condições aparentes e acessíveis do apartamento ou casa antes de avançar na negociação.',
    heading: 'Vistoria pré-compra',
    headingAccent: 'de imóvel em João Pessoa.',
    intro:
      'Antes de avançar na compra, uma vistoria técnica ajuda a registrar as condições aparentes e acessíveis do imóvel e a identificar pontos que merecem atenção.',
    sectionTitle: 'O que observar antes de comprar um imóvel?',
    sectionIntro:
      'A inspeção visual organiza o registro dos elementos acessíveis incluídos no escopo. Ela oferece informações sobre as condições observadas, sem substituir avaliação de valor, análise documental ou investigação especializada.',
    inspectionItems: [
      'Pisos, revestimentos, pintura e forros',
      'Portas, janelas, esquadrias e fechaduras',
      'Tomadas e pontos elétricos acessíveis',
      'Torneiras, ralos e escoamento aparente',
      'Sinais visíveis de infiltração, umidade e fissuras',
      'Registro fotográfico dos pontos observados',
    ],
    whatsappText:
      'Olá! Gostaria de solicitar um orçamento para vistoria pré-compra de um imóvel.',
    faqs: [
      {
        question: 'Quando contratar uma vistoria pré-compra?',
        answer:
          'O ideal é agendar antes de concluir a negociação, para registrar as condições aparentes do imóvel antes da decisão final. O escopo e a disponibilidade são combinados no orçamento.',
      },
      {
        question: 'A vistoria pré-compra substitui uma perícia ou avaliação?',
        answer:
          'Não. A vistoria registra condições aparentes e elementos acessíveis conforme o escopo contratado. Não substitui avaliação de valor, análise documental, ensaios ou perícias.',
      },
      {
        question: 'O que recebo depois da vistoria?',
        answer:
          'Conforme o serviço contratado, você recebe documentação com a descrição das condições observadas e registros fotográficos.',
      },
    ],
  },
  postWork: {
    path: '/vistoria-pos-obra',
    cardTitle: 'Vistoria pós-obra',
    cardDescription:
      'Documente condições aparentes e pontos que merecem atenção após a execução de uma obra.',
    seoTitle: 'Vistoria Pós-obra em João Pessoa',
    metaDescription:
      'Vistoria pós-obra em João Pessoa para registrar condições aparentes de acabamentos e elementos acessíveis, conforme o escopo contratado.',
    heading: 'Vistoria pós-obra',
    headingAccent: 'de imóvel em João Pessoa.',
    intro:
      'Após a execução de uma obra ou serviço, a vistoria observa e documenta condições aparentes e acessíveis que mereçam atenção, de acordo com o escopo definido.',
    sectionTitle: 'Quais pontos podem ser registrados?',
    sectionIntro:
      'A inspeção visual é organizada conforme o imóvel e a necessidade informada. O registro descreve as condições observadas; não representa uma certificação geral da obra nem uma investigação de itens ocultos.',
    inspectionItems: [
      'Acabamentos, pisos e revestimentos aparentes',
      'Pintura, paredes e forros acessíveis',
      'Portas, janelas, esquadrias e fechaduras',
      'Pontos elétricos e hidráulicos aparentes',
      'Sinais visíveis de umidade, fissuras ou irregularidades',
      'Registro fotográfico dos pontos observados',
    ],
    whatsappText:
      'Olá! Gostaria de solicitar um orçamento para vistoria pós-obra de um imóvel.',
    faqs: [
      {
        question: 'O que é avaliado em uma vistoria pós-obra?',
        answer:
          'São observados elementos aparentes e acessíveis previstos no escopo, como acabamentos, esquadrias, pontos elétricos e hidráulicos aparentes e sinais visíveis de umidade ou fissuras.',
      },
      {
        question: 'A vistoria pós-obra certifica toda a execução?',
        answer:
          'Não. O serviço registra condições aparentes dentro do escopo contratado. Não equivale a uma certificação geral da obra nem substitui ensaios ou avaliações específicas.',
      },
      {
        question: 'O que recebo depois da vistoria?',
        answer:
          'Conforme o serviço contratado, você recebe documentação com a descrição das condições observadas e registros fotográficos.',
      },
    ],
  },
};

export function createServiceMetadata(service: ServicePageData): Metadata {
  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical: service.path,
    },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url: service.path,
      siteName,
      title: service.seoTitle,
      description: service.metaDescription,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${siteName} — ${service.cardTitle}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seoTitle,
      description: service.metaDescription,
      images: ['/opengraph-image'],
    },
  };
}

export function createServiceStructuredData(service: ServicePageData) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.cardTitle,
        serviceType: service.cardTitle,
        description: service.metaDescription,
        url: `${siteUrl}${service.path}`,
        provider: {
          '@type': 'LocalBusiness',
          name: siteName,
          url: siteUrl,
        },
        areaServed: {
          '@type': 'City',
          name: 'João Pessoa',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      },
    ],
  };
}
