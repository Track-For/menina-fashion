"use client";

import Image from "next/image";
import { useState } from "react";

const directions = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Avenida 85, 1881, Setor Marista, Goiânia, Goiás");
const inspirations = [
  { image: "editorial", title: "Presença, sem esforço.", category: "Na cidade", text: "Um olhar contemporâneo para acompanhar o seu ritmo.", alt: "Inspiração de moda urbana com look preto e casaco" },
  { image: "details", title: "Seu momento de brilhar.", category: "Para celebrar", text: "Inspirações para os dias que merecem um toque a mais.", alt: "Referência de vestido feminino em um editorial ao ar livre" },
  { image: "everyday", title: "O cotidiano com estilo.", category: "No seu tempo", text: "A liberdade de descobrir o que combina com você.", alt: "Mulheres com sacolas em um passeio de compras" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }
function Brand({ footer = false }: { footer?: boolean }) { return <a href="#inicio" className={`brand${footer ? " brand-footer" : ""}`} aria-label="Menina Fashion — início">menina<span>FASHION</span></a>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
  return (
    <div id="inicio" className="site-shell">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <div className="announcement"><span>DE GOIÂNIA PARA VOCÊ</span><p>Marca própria. Moda feminina. Entregas para todo o Brasil. <span aria-hidden="true">↗</span></p><span>VAREJO</span></div>
      <header className="header">
        <Brand />
        <nav aria-label="Navegação principal" id="navigation" className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#inspiracoes" onClick={() => setMenuOpen(false)}>Inspire-se</a><a href="#essencia" onClick={() => setMenuOpen(false)}>Nossa essência</a><a href="#loja" onClick={() => setMenuOpen(false)}>A loja</a>
        </nav>
        <a className="header-link" href="#loja">Encontre a Menina <Arrow /></a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)} onKeyDown={event => { if (event.key === "Escape") setMenuOpen(false); }}>{menuOpen ? "Fechar −" : "Menu +"}</button>
      </header>
      <main id="conteudo">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy"><span className="eyebrow"><i /> MENINA FASHION / MODA FEMININA</span><h1 id="hero-title">Seu estilo.<br />Sua essência.<br /><em>Seu momento.</em></h1><p>Moda para se reconhecer.<br />E se vestir de você, todos os dias.</p><a className="button button-dark" href="#inspiracoes">Explore nosso universo <Arrow /></a><div className="hero-foot"><span>MARCA PRÓPRIA · VAREJO</span><a href="#essencia">DESCUBRA MAIS <span aria-hidden="true">↓</span></a></div></div>
          <div className="hero-image"><Image src="/images/fashion/editorial.jpg" alt="Editorial ilustrativo de moda feminina: look preto em cenário urbano" fill priority sizes="(max-width: 760px) 100vw, 54vw" /><div className="image-topline"><span>UM OLHAR PARA O AGORA</span><span>01 — MF</span></div><div className="image-caption"><span>MENINA É SER VOCÊ.</span><p>Vista a sua<br /><em>melhor versão.</em></p></div><span className="photo-credit">EDITORIAL DE INSPIRAÇÃO</span></div>
          <a href="#essencia" className="round-seal" aria-label="Conheça a marca própria Menina Fashion"><span>MENINA FASHION</span><em>mf.</em><span>FEITA DE ESTILO</span></a>
        </section>
        <div className="brand-strip"><span>ESSÊNCIA FEMININA</span><i>✳</i><span>MARCA PRÓPRIA</span><i>✳</i><span>DO SEU JEITO</span><i>✳</i><span>PARA TODO O BRASIL</span><i>✳</i></div>
        <section className="inspirations section-pad" id="inspiracoes" aria-labelledby="inspiration-title">
          <div className="section-label"><span>01 / SEU PRÓXIMO LOOK COMEÇA AQUI</span><span>O UNIVERSO MENINA</span></div>
          <div className="section-heading"><h2 id="inspiration-title">Mil possibilidades.<br /><em>Uma só você.</em></h2><div><p>Um pouco de inspiração para cada versão sua.<br />Encontre o estilo que faz sentido para o seu momento.</p><div className="filters" aria-label="Filtrar inspirações">{["Todos", "Na cidade", "Para celebrar", "No seu tempo"].map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div></div>
          <div className="inspiration-grid">{inspirations.filter(item => filter === "Todos" || filter === item.category).map((item, index) => <article className="inspiration-card" key={item.image}><div className={`card-image photo-${item.image}`}><Image src={`/images/fashion/${item.image}.jpg`} alt={item.alt} fill sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw" /><span className="card-tag">{item.category}</span><span className="card-number">0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <p className="image-disclaimer">Imagens ilustrativas de inspiração de estilo. Não representam o catálogo da loja.</p>
        </section>
        <section className="essence" id="essencia" aria-labelledby="essence-title"><div className="essence-photo"><Image src="/images/fashion/details.jpg" alt="Editorial ilustrativo de vestido feminino em tom suave" fill sizes="(max-width: 760px) 100vw, 48vw" /><span>FEMININA. LIVRE. VOCÊ.</span></div><div className="essence-copy"><span className="eyebrow">02 / NOSSA ESSÊNCIA</span><span className="essence-monogram" aria-hidden="true">mf.</span><h2 id="essence-title">Mais que vestir.<br /><em>Se reconhecer.</em></h2><p>A Menina Fashion é uma marca própria de moda feminina, com venda no varejo e endereço no coração do Setor Marista, em Goiânia.</p><p>Nosso universo é um convite para explorar o seu estilo e expressar quem você é. Porque a melhor parte de um look é se sentir você.</p><a href="#loja" className="text-link">Conheça a nossa loja <Arrow /></a></div></section>
        <section className="delivery"><span className="delivery-symbol" aria-hidden="true">↗</span><div><span className="eyebrow">DE GOIÂNIA PARA TODO O BRASIL</span><h2>Seu estilo não tem <em>fronteiras.</em></h2></div><p>Está longe? A Menina chega até você.<br />Entregamos para todo o Brasil.</p></section>
        <section className="store section-pad" id="loja" aria-labelledby="store-title"><div className="section-label"><span>03 / VEM SER MENINA</span><span>GOIÂNIA, GOIÁS</span></div><div className="store-grid"><div><span className="eyebrow">UM ENCONTRO COM O SEU ESTILO</span><h2 id="store-title">Sua próxima<br />descoberta está<br /><em>aqui.</em></h2></div><div className="store-details"><span className="location-icon" aria-hidden="true">↗</span><h3>Menina Fashion</h3><p>Av. 85, nº 1881<br />Setor Marista · Goiânia — Goiás</p><a href={directions} target="_blank" rel="noreferrer" className="button button-dark">Como chegar <Arrow /></a><div className="store-note"><span>MARCA PRÓPRIA</span><span>VENDA NO VAREJO</span><span>ENTREGAS PARA TODO O BRASIL</span></div></div></div></section>
      </main>
      <footer className="footer"><div className="footer-main"><Brand footer /><p>Moda feminina.<br />Do seu jeito.</p><a href="#inicio">VOLTAR AO TOPO ↑</a></div><div className="footer-bottom"><span>© 2026 MENINA FASHION</span><span>GOIÂNIA / GO · BRASIL</span><span>VISTA A SUA ESSÊNCIA.</span></div></footer>
    </div>
  );
}
