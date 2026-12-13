"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import XpGallery from "./components/xp/xp-gallery";
import XpTiltCard from "./components/xp/xp-tilt-card";
import XpShader, { type XpMotion, type XpTint } from "./components/xp/xp-shader";
import useXpMotion, { jumpToPanel } from "./components/xp/use-xp-motion";

const directions = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Avenida 85, 1881, Setor Marista, Goiânia, Goiás");
const looks = {
  denim: "/images/Screenshot 2026-11-12 at 07.58.26.png",
  family: "/images/Screenshot 2026-11-12 at 07.59.31.png",
  portrait: "/images/Screenshot 2026-11-12 at 07.59.58.png",
  dress: "/images/Screenshot 2026-11-12 at 08.00.50.png",
};
const inspirations = [
  { image: "editorial", title: "Presença, sem esforço.", category: "Na cidade", text: "Um olhar contemporâneo para acompanhar o seu ritmo.", alt: "Inspiração de moda urbana com look e casaco" },
  { image: "details", title: "Seu momento de brilhar.", category: "Para celebrar", text: "Inspirações para os dias que merecem um toque a mais.", alt: "Referência de vestido feminino em um editorial ao ar livre" },
  { image: "everyday", title: "O cotidiano com estilo.", category: "No seu tempo", text: "A liberdade de descobrir o que combina com você.", alt: "Mulher com casaco e óculos em um passeio pela cidade" },
];
const steps = [
  { n: "01", name: "Escolher.", title: "Marca própria, do seu jeito.", text: "Peças da nossa marca, pensadas para a mulher que quer se reconhecer no que veste.", items: ["Moda feminina", "Marca própria", "Um look para cada momento"], code: "SEU ESTILO" },
  { n: "02", name: "Provar.", title: "Na loja do Setor Marista.", text: "Venha conhecer a Menina na Av. 85, nº 1881, em Goiânia.", items: ["Venda no varejo", "Loja no Setor Marista", "Goiânia — Goiás"], code: "SUA ESSÊNCIA" },
  { n: "03", name: "Receber.", title: "Onde você estiver.", text: "Está longe? A Menina chega até você, em qualquer lugar do Brasil.", items: ["Entregas para todo o Brasil", "De Goiânia para você", "Vista a sua essência"], code: "SEU MOMENTO" },
];
const rose: XpTint = { base: [0.89, 0.71, 0.74], peak: [1, 0.96, 0.94] };

function Arrow() { return <span aria-hidden="true">↗</span>; }
function Brand({ footer = false }: { footer?: boolean }) { return <a href="#inicio" className={`brand${footer ? " brand-footer" : ""}`} aria-label="Menina Fashion — início">menina<span>FASHION</span></a>; }
function LookTile({ src, text }: { src: string; text: string }) {
  return <div className="xp-tile-photo"><Image src={src} alt="" fill sizes="(max-width: 760px) 40vw, 30vw" /><span>{text}</span></div>;
}
function TypeTile() {
  return <div className="xp-tile-type"><span className="xp-micro">MENINA FASHION / MODA FEMININA</span><strong>Seu estilo.<br />Sua essência.<br /><em>Seu momento.</em></strong><span aria-hidden="true">↗</span></div>;
}
function BrandTile() {
  return <div className="xp-tile-brand"><span className="xp-micro">MARCA PRÓPRIA</span><Image src="/images/Logo.png" alt="" width={662} height={642} sizes="20vw" /><span className="xp-micro">GOIÂNIA → BRASIL</span></div>;
}
function registerOn(list: { current: XpMotion[] }) {
  return (index: number, render: () => void) => {
    const surface = list.current[index];
    surface.render = render;
    return () => { if (surface.render === render) surface.render = undefined; };
  };
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const travelMotion = useRef<XpMotion[]>([{ progress: 0 }]);
  const cardMotion = useRef<XpMotion[]>(steps.map(() => ({ progress: 0 })));
  const registerTravel = useCallback((index: number, render: () => void) => registerOn(travelMotion)(index, render), []);
  const registerCard = useCallback((index: number, render: () => void) => registerOn(cardMotion)(index, render), []);
  useXpMotion(root, { travel: travelMotion, cards: cardMotion, onPanel: setActive });

  return (
    <div id="inicio" className="site-shell" ref={root}>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <div className="announcement"><span>DE GOIÂNIA PARA VOCÊ</span><p>Marca própria. Moda feminina. Entregas para todo o Brasil. <span aria-hidden="true">↗</span></p><span>VAREJO</span></div>
      <header className="header xp-glass">
        <Brand />
        <nav aria-label="Navegação principal" id="navigation" className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#looks" onClick={() => setMenuOpen(false)}>Looks</a><a href="#inspiracoes" onClick={() => setMenuOpen(false)}>Inspire-se</a><a href="#essencia" onClick={() => setMenuOpen(false)}>Nossa essência</a><a href="#loja" onClick={() => setMenuOpen(false)}>A loja</a>
        </nav>
        <a className="header-link" href="#loja">Encontre a Menina <Arrow /></a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)} onKeyDown={event => { if (event.key === "Escape") setMenuOpen(false); }}>{menuOpen ? "Fechar −" : "Menu +"}</button>
      </header>
      <main id="conteudo">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy" data-xp-stagger><span className="eyebrow"><i /> MENINA FASHION / MODA FEMININA</span><h1 id="hero-title">Seu estilo.<br />Sua essência.<br /><em>Seu momento.</em></h1><p>Moda para se reconhecer.<br />E se vestir de você, todos os dias.</p><a className="button button-dark" href="#looks">Explore nosso universo <Arrow /></a><div className="hero-foot"><span>MARCA PRÓPRIA · VAREJO</span><a href="#essencia">DESCUBRA MAIS <span aria-hidden="true">↓</span></a></div></div>
          <div className="hero-image"><Image src="/images/fashion/editorial.jpg" alt="Editorial ilustrativo de moda feminina em cenário urbano" fill priority sizes="(max-width: 760px) 100vw, 54vw" /><div className="image-topline"><span>UM OLHAR PARA O AGORA</span><span>01 — MF</span></div><div className="image-caption"><span>MENINA É SER VOCÊ.</span><p>Vista a sua<br /><em>melhor versão.</em></p></div><span className="photo-credit">EDITORIAL DE INSPIRAÇÃO</span></div>
          <a href="#essencia" className="round-seal" aria-label="Conheça a marca própria Menina Fashion"><span>MENINA FASHION</span><em>mf.</em><span>FEITA DE ESTILO</span></a>
        </section>
        <div className="brand-strip"><span>ESSÊNCIA FEMININA</span><i>✳</i><span>MARCA PRÓPRIA</span><i>✳</i><span>DO SEU JEITO</span><i>✳</i><span>PARA TODO O BRASIL</span><i>✳</i></div>

        <XpGallery
          id="looks"
          label="Looks da Menina Fashion"
          columns={[
            [<LookTile key="a" src={looks.denim} text="Jeans do seu jeito." />, <TypeTile key="b" />, <LookTile key="c" src={looks.dress} text="Leveza para o dia." />],
            [<LookTile key="a" src={looks.family} text="Momentos para combinar." />, <BrandTile key="b" />, <LookTile key="c" src={looks.portrait} text="Simples. Marcante." />],
            [<LookTile key="a" src={looks.dress} text="Feminina, do seu jeito." />, <LookTile key="b" src={looks.denim} text="Para o seu ritmo." />, <TypeTile key="c" />],
          ]}
          caption={<h2>Feita para<br /><em>vestir você.</em></h2>}
        />

        <section className="xp-panels" id="inspiracoes" aria-labelledby="inspiration-title" style={{ "--xp-panel-count": inspirations.length } as React.CSSProperties}>
          <div className="xp-panels-copy">
            <span className="eyebrow">01 / SEU PRÓXIMO LOOK COMEÇA AQUI</span>
            <h2 id="inspiration-title">Mil possibilidades.<br /><em>Uma só você.</em></h2>
            <div className="xp-panel-list">
              {inspirations.map((item, i) => <button key={item.image} type="button" className={active === i ? "is-active" : ""} aria-current={active === i ? "step" : undefined} onClick={() => { jumpToPanel(i); setActive(i); }}><span className="xp-step">0{i + 1}</span><span>{item.category}</span><Arrow /><small>{item.text}</small></button>)}
            </div>
            <p className="xp-scroll-note">CONTINUE ROLANDO PARA EXPLORAR ↓</p>
            <p className="image-disclaimer">Imagens ilustrativas de inspiração de estilo. Não representam o catálogo da loja.</p>
          </div>
          <div className="xp-panel-images">
            {inspirations.map((item, i) => <article className="xp-panel" id={"painel-" + i} key={item.image}>
              <Image src={`/images/fashion/${item.image}.jpg`} alt={item.alt} fill sizes="(max-width: 760px) 92vw, 55vw" className={`photo-${item.image}`} />
              <div className="xp-panel-overlay"><span className="xp-micro">{item.category.toUpperCase()}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#loja">Encontre a Menina <Arrow /></a></div>
            </article>)}
          </div>
        </section>

        <section className="essence xp-travel" id="essencia" aria-labelledby="essence-title">
          <div className="essence-left"><span className="eyebrow">02 / NOSSA ESSÊNCIA</span><h2 id="essence-title" data-xp-travel-target>Mais que vestir.<br /><em>Se reconhecer.</em></h2><p className="essence-foot">FEMININA. LIVRE. VOCÊ.</p></div>
          <div className="essence-copy">
            <div className="xp-travel-slot"><div className="xp-travel-photo"><Image src="/images/fashion/details.jpg" alt="Editorial ilustrativo de vestido feminino em tom suave" fill sizes="(max-width: 760px) 76vw, 36vw" /><XpShader motion={travelMotion} index={0} onReady={registerTravel} tint={rose} imageSrc="/images/fashion/details.jpg" /></div></div>
            <span className="essence-monogram" aria-hidden="true">mf.</span>
            <h3>Primeiro, você.<br /><em>Depois, o look.</em></h3>
            <p>A Menina Fashion é uma marca própria de moda feminina, com venda no varejo e endereço no coração do Setor Marista, em Goiânia.</p>
            <p>Nosso universo é um convite para explorar o seu estilo e expressar quem você é. Porque a melhor parte de um look é se sentir você.</p>
            <a href="#loja" className="text-link">Conheça a nossa loja <Arrow /></a>
          </div>
        </section>

        <div className="xp-finale" id="brasil">
          <div className="xp-finale-stage">
            <section className="xp-statement" aria-label="Para todo o Brasil"><div className="xp-fill" /><div className="xp-statement-content"><span className="eyebrow">03 / DE GOIÂNIA PARA TODO O BRASIL</span><h2>Seu estilo<br />não tem<br /><mark><em>fronteiras.</em></mark></h2><p>Está longe? A Menina chega até você.</p></div></section>
            <section className="xp-card-scene" aria-label="Como comprar na Menina Fashion">
              <div className="xp-cards">
                {steps.map((step, index) => <article className={`xp-card${index === 2 ? " is-dark" : ""}`} key={step.n}><XpShader motion={cardMotion} index={index} onReady={registerCard} tint={rose} dark={index === 2} /><div className="xp-card-top"><span>MENINA / {step.n}</span><span aria-hidden="true">↗</span></div><h3>{step.name}</h3><h4>{step.title}</h4><p>{step.text}</p><ul>{step.items.map(item => <li key={item}>{item}</li>)}</ul><div className="xp-card-ticket"><span>MENINA FASHION · MODA FEMININA</span><strong>{step.code}</strong><div className="xp-barcode" aria-hidden="true" /></div></article>)}
              </div>
            </section>
          </div>
        </div>

        <section className="store section-pad" id="loja" aria-labelledby="store-title"><div className="section-label"><span>04 / VEM SER MENINA</span><span>GOIÂNIA, GOIÁS</span></div><div className="store-grid"><div><span className="eyebrow">UM ENCONTRO COM O SEU ESTILO</span><h2 id="store-title">Sua próxima<br />descoberta está<br /><em>aqui.</em></h2><XpTiltCard className="store-card"><Image src="/images/Logo.png" alt="" width={662} height={642} sizes="(max-width: 760px) 50vw, 18vw" /></XpTiltCard></div><div className="store-details"><span className="location-icon" aria-hidden="true">↗</span><h3>Menina Fashion</h3><p>Av. 85, nº 1881<br />Setor Marista · Goiânia — Goiás</p><a href={directions} target="_blank" rel="noreferrer" className="button button-dark">Como chegar <Arrow /></a><div className="store-note"><span>MARCA PRÓPRIA</span><span>VENDA NO VAREJO</span><span>ENTREGAS PARA TODO O BRASIL</span></div></div></div></section>
      </main>
      <footer className="footer"><div className="footer-main"><Brand footer /><p>Moda feminina.<br />Do seu jeito.</p><a href="#inicio">VOLTAR AO TOPO ↑</a></div><div className="footer-bottom"><span>© 2026 MENINA FASHION</span><span>GOIÂNIA / GO · BRASIL</span><span>VISTA A SUA ESSÊNCIA.</span></div></footer>
    </div>
  );
}
