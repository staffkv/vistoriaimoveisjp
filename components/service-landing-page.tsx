import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { siteName } from '@/lib/site';
import {
  createServiceStructuredData,
  servicePages,
  type ServicePageData,
} from '@/lib/service-pages';

const processSteps = [
  ['Conte sobre o imóvel', 'Envie localização, tipo de imóvel e data desejada.'],
  ['Receba o orçamento', 'O escopo é definido conforme o imóvel e a necessidade informada.'],
  ['Agende a vistoria', 'A data e o horário são combinados com você.'],
  ['Receba o registro', 'Você recebe a documentação prevista no serviço contratado.'],
];

export function ServiceLandingPage({
  service,
}: {
  service: ServicePageData;
}) {
  const whatsappUrl = `https://wa.me/5583999364840?text=${encodeURIComponent(service.whatsappText)}`;
  const relatedServices = Object.values(servicePages).filter(
    ({ path }) => path !== service.path,
  );
  const structuredData = createServiceStructuredData(service);

  return (
    <main className="service-page">
      <header className="site-header">
        <Link href="/" className="brand" aria-label={`${siteName} — início`}>
          <Image
            className="brand-logo"
            src="/logo.png"
            alt={siteName}
            width={166}
            height={74}
          />
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/#servicos">Serviços</Link>
          <Link href="/#processo">Como funciona</Link>
          <Link href="/#duvidas">Dúvidas</Link>
        </nav>
        <a
          className="header-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> Pedir orçamento
        </a>
      </header>

      <ol className="service-breadcrumb section-shell" aria-label="Você está em">
        <li><Link href="/">Início</Link></li>
        <li aria-hidden="true"><ChevronRight size={14} /></li>
        <li aria-current="page">{service.cardTitle}</li>
      </ol>

      <section className="service-hero section-shell">
        <div>
          <p className="eyebrow">Vistoria técnica em João Pessoa e região</p>
          <h1>
            {service.heading} <em>{service.headingAccent}</em>
          </h1>
          <p className="hero-text">{service.intro}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar orçamento <ArrowRight size={18} />
            </a>
            <span className="click-trigger">
              Atendimento mediante agendamento pelo WhatsApp
            </span>
          </div>
        </div>
        <aside className="service-summary">
          <p className="eyebrow">Escopo da inspeção</p>
          <h2>Registro claro das condições observadas.</h2>
          <ul>
            <li><Check size={17} /> Elementos aparentes e acessíveis</li>
            <li><Check size={17} /> Escopo definido para o imóvel</li>
            <li><Check size={17} /> Registro fotográfico conforme o serviço</li>
          </ul>
        </aside>
      </section>

      <div className="proof-bar">
        <div className="section-shell proof-inner">
          <p>
            A vistoria considera condições aparentes e elementos acessíveis.
            Ela não substitui ensaios ou avaliações para investigar problemas
            ocultos.
          </p>
          <Link href="/#processo">
            Veja como funciona <ChevronRight size={17} />
          </Link>
        </div>
      </div>

      <section className="section-shell service-details">
        <div className="section-heading narrow">
          <p className="eyebrow">O que é observado</p>
          <h2>{service.sectionTitle}</h2>
          <p className="service-section-intro">{service.sectionIntro}</p>
        </div>
        <ul className="service-points">
          {service.inspectionItems.map((item) => (
            <li key={item}><Check size={18} /> {item}</li>
          ))}
        </ul>
      </section>

      <section className="service-process">
        <div className="section-shell">
          <div className="section-heading narrow">
            <p className="eyebrow">Etapas do atendimento</p>
            <h2>Como funciona a contratação?</h2>
          </div>
          <ol className="steps">
            {processSteps.map(([title, description], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-shell faq-section service-faq" id="duvidas">
        <div className="section-heading narrow">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2>Dúvidas sobre {service.cardTitle.toLowerCase()}?</h2>
        </div>
        <div className="faq-list">
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<ChevronRight size={20} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-shell service-related">
        <div className="section-heading narrow">
          <p className="eyebrow">Outros serviços</p>
          <h2>Conheça também</h2>
        </div>
        <div className="service-related-grid">
          {relatedServices.map((related) => (
            <Link
              className="service-related-card"
              href={related.path}
              key={related.path}
            >
              <span>{related.cardTitle}</span>
              <ArrowRight size={18} />
              <p>{related.cardDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="final-cta section-shell">
        <div>
          <p className="eyebrow">João Pessoa e região</p>
          <h2>Conte sobre o imóvel que você precisa vistoriar.</h2>
        </div>
        <div>
          <p>
            Envie a localização, o tipo de imóvel e a data desejada para receber
            um orçamento conforme o escopo necessário.
          </p>
          <a
            className="button button-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Falar pelo WhatsApp <MessageCircle size={18} />
          </a>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-inner">
          <Link href="/" className="brand" aria-label={`${siteName} — início`}>
            <Image
              className="brand-logo"
              src="/logo.png"
              alt={siteName}
              width={166}
              height={74}
            />
          </Link>
          <div>
            <strong>Atendimento</strong>
            <p>Segunda a sexta: 08h às 17h<br />Sábado: 08h às 12h</p>
          </div>
          <div>
            <strong>Fale conosco</strong>
            <p>
              <a href="tel:+5583999364840">(83) 99936-4840</a><br />
              <a href="https://instagram.com/vistoriadeimoveisjp" target="_blank" rel="noreferrer">
                @vistoriadeimoveisjp
              </a>
            </p>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          Vistoria técnica de imóveis em João Pessoa — PB
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Vistoria de Imóveis JP pelo WhatsApp"
      >
        <MessageCircle size={22} />
        <span>Fale no WhatsApp</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  );
}
