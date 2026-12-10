import { ScreenshotFrame } from "@/components/projects/ScreenshotFrame";
import Image from "next/image";
import Link from "next/link";
import { LabHero } from "@/components/home/LabHero";
import { ProductConfigurator } from "@/components/home/ProductConfigurator";
import { MorvelioChallenge } from "@/components/home/MorvelioChallenge";
import { trabalhos } from "@/content/portfolio";
import { juntarLojas, vitrine } from "@/content/vitrine";
import "@/components/home/HomeExperience.css";

export const revalidate = 3600;
export default function Home() {
  const { nasLojas, emProducao, lojasEmComum } = vitrine();
  const lojas = juntarLojas(lojasEmComum);
  return (
    <div className="hx">
      <LabHero />
      <noscript>
        <p className="px-6 py-4 text-sm">
          Ative o JavaScript para experimentar o laboratório, o configurador e o
          desafio. Os projetos e os links de contato continuam disponíveis
          abaixo.
        </p>
      </noscript>
      {/* Fatos que a pessoa pode conferir nas lojas, contados a partir dos próprios projetos. */}
      <ul className="hx-ribbon" aria-label="O estúdio em números">
        <li>{`${nasLojas.length} APPS E JOGOS PUBLICADOS`}</li>
        {lojas ? <li>{`NA ${lojas.toUpperCase()}`}</li> : null}
        {emProducao.length > 0 ? (
          <li>
            {`${emProducao.length} ${emProducao.length === 1 ? "JOGO" : "JOGOS"} EM PRODUÇÃO`}
          </li>
        ) : null}
      </ul>
      <section
        id="nas-lojas"
        className="hx-section hx-shelf"
        aria-labelledby="home-shelf-title"
      >
        <div className="hx-section-heading">
          <div>
            <p className="hx-kicker">01 / FEITOS AQUI. JÁ NAS LOJAS.</p>
            <h2 id="home-shelf-title">
              Apps e jogos
              <br />
              <em>do próprio estúdio.</em>
            </h2>
          </div>
          <p>
            Criados, publicados e mantidos pela Blajeen Labs.
            {lojas ? (
              <>
                <br />
                {`Disponíveis na ${lojas}.`}
              </>
            ) : null}
          </p>
        </div>
        <ul className="hx-shelf-grid">
          {nasLojas.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className="hx-shelf-card">
                <Image
                  src={item.icone.src}
                  alt=""
                  width={72}
                  height={72}
                  sizes="72px"
                />
                <span>
                  <strong>{item.nome}</strong>
                  <small>{item.categoria}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {emProducao.length > 0 ? (
          <div className="hx-shelf-next">
            <p className="hx-kicker">EM PRODUÇÃO</p>
            <ul>
              {emProducao.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hx-shelf-card is-next">
                    <Image
                      src={item.icone.src}
                      alt=""
                      width={48}
                      height={48}
                      sizes="48px"
                    />
                    <span>
                      <strong>{item.nome}</strong>
                      <small>EM BREVE</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
      <ProductConfigurator />
      <section
        id="trabalhos"
        className="hx-section"
        aria-labelledby="home-work-title"
      >
        <div className="hx-section-heading">
          <div>
            <p className="hx-kicker">
              03 / FORA DO LABORATÓRIO. NO MUNDO REAL.
            </p>
            <h2 id="home-work-title">
              Cada projeto,
              <br />
              <em>uma resposta própria.</em>
            </h2>
          </div>
          <p>
            Identidades diferentes. Necessidades reais.
            <br />
            Conheça o trabalho por trás de cada entrega.
            <br />
            <Link
              href="/trabalhos"
              className="inline-block mt-4 underline underline-offset-4"
            >
              Todos os projetos ↗
            </Link>
          </p>
        </div>
        <div className="hx-work-grid">
          {trabalhos.slice(0, 3).map((t) => (
            <Link href={t.href} className="hx-work-card" key={t.id}>
              <ScreenshotFrame src={t.capa} alt={t.capaAlt} label={t.cliente}/>
              <div>
                <small>{t.categoria}</small>
                <h3>{t.cliente}</h3>
                <p>{t.resumo}</p>
                <span>Conheça o projeto ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <MorvelioChallenge />
      <section
        className="hx-final"
        aria-labelledby="home-final-title"
      >
        <div>
          <p className="hx-kicker">O PRÓXIMO PROJETO PODE COMEÇAR AQUI.</p>
          <h2 id="home-final-title">
            Agora imagine isso
            <br />
            <em>com a sua ideia.</em>
          </h2>
          <p>
            Você traz o que quer transformar. Nós ajudamos a desenhar, construir
            e colocar em funcionamento.
          </p>
        </div>
        <Link
          href="/crie-seu-projeto"
          className="hx-button"
        >
          Vamos criar seu projeto ↗
        </Link>
      </section>
    </div>
  );
}
