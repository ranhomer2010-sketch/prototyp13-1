import { useEffect, useState } from "react";

const services = [
  {
    number: "01",
    title: "Расслабление",
    copy: "Здесь будет название процедуры, короткое описание эффекта, длительность и стоимость.",
  },
  {
    number: "02",
    title: "Восстановление",
    copy: "Здесь расскажем, с какими запросами работает специалист и как подбирает технику массажа.",
  },
  {
    number: "03",
    title: "Забота о теле",
    copy: "Здесь будет ещё одно ключевое направление из реального списка услуг мастера.",
  },
];

const navLinks = [
  { label: "История", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Портфолио", href: "#portfolio" },
  { label: "Запись", href: "#contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-background anim-fade-in"
          src={`${import.meta.env.BASE_URL}images/massage-hands-hero.webp`}
          alt=""
        />
        <div className="hero-shade" aria-hidden="true" />

        <header className="hero-header">
          <a className="brand anim-fade-up delay-brand" href="#top">
            Специалист
          </a>
          <p className="hero-year anim-fade-up delay-year">2026</p>
          <nav className="desktop-nav" aria-label="Навигация по странице">
            {navLinks.slice(0, 3).map((item, index) => (
              <a
                key={item.label}
                className="anim-fade-up"
                style={{ animationDelay: `${1000 + index * 80}ms` }}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="desktop-socials">
            {["MAX", "WhatsApp", "Карты"].map((item, index) => (
              <a
                key={item}
                className="anim-fade-up"
                style={{ animationDelay: `${1150 + index * 80}ms` }}
                href="#contact"
              >
                {item}
              </a>
            ))}
          </div>
          <button
            className={`menu-button anim-fade-up delay-year ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <div className="marquee-wrap anim-fade-up delay-marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>Специалист&nbsp;·&nbsp;Массаж&nbsp;</span>
            <span>Специалист&nbsp;·&nbsp;Массаж&nbsp;</span>
          </div>
        </div>

        <div className="hero-rule anim-line" />

        <div className="hero-footer">
          <p className="hero-role anim-fade-up delay-footer-left">
            Персональный мастер
            <br />
            Массаж с вниманием
            <br />
            к вашему состоянию
          </p>
          <p className="hero-placeholder anim-fade-up delay-footer-right">
            Кадр процедуры
            <br />
            заменим реальной
            <br />
            съёмкой
          </p>
        </div>

        <div
          className={`drawer-backdrop ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden={!menuOpen}
        >
          <aside className="mobile-drawer" onClick={(event) => event.stopPropagation()}>
            <p className="drawer-label">Навигация</p>
            <nav>
              {navLinks.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ transitionDelay: menuOpen ? `${250 + index * 70}ms` : "0ms" }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <p className="drawer-label social-label">Связаться</p>
            <div className="drawer-socials">
              <a href="#contact">MAX</a>
              <a href="#contact">WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="section-index">01 / 05</div>
        <div className="about-main">
          <p className="section-label">О мастере</p>
          <h2 id="about-title">Здесь будет история специалиста</h2>
          <p className="lead-copy">
            Путь в профессию, подход к работе с телом и причины, по которым
            клиенты возвращаются.
          </p>
        </div>
        <div className="about-facts">
          <div><span>01</span><p>Здесь будет опыт работы</p></div>
          <div><span>02</span><p>Здесь будет специализация</p></div>
          <div><span>03</span><p>Здесь будет особенность подхода</p></div>
        </div>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-title">
        <div className="services-heading">
          <div>
            <p className="section-label">Направления</p>
            <h2 id="services-title">Услуги специалиста</h2>
          </div>
          <p>Названия, длительность и стоимость добавим после согласования.</p>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <article key={service.number} className="service-row">
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <i aria-hidden="true">↗</i>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
        <div className="portfolio-heading">
          <p className="section-label">Портфолио</p>
          <h2 id="portfolio-title">Человек, процесс, пространство</h2>
        </div>
        <div className="portfolio-grid">
          <article className="portfolio-card portfolio-main">
            <div className="portfolio-photo" />
            <div className="portfolio-caption">
              <p>Портрет</p>
              <h3>Здесь будет фотография специалиста</h3>
              <span>01</span>
            </div>
          </article>
          <article className="portfolio-card portfolio-process">
            <div className="portfolio-photo" />
            <div className="portfolio-caption">
              <p>Процесс</p>
              <h3>Здесь будет кадр с процедуры</h3>
              <span>02</span>
            </div>
          </article>
          <article className="portfolio-card portfolio-space">
            <div className="portfolio-photo" />
            <div className="portfolio-caption">
              <p>Пространство</p>
              <h3>Здесь будет атмосфера кабинета</h3>
              <span>03</span>
            </div>
          </article>
        </div>
      </section>

      <section className="review-section" aria-labelledby="review-title">
        <div className="review-index">04 / 05</div>
        <p className="section-label">Отзывы</p>
        <blockquote id="review-title">
          «Здесь будет настоящий отзыв клиента о внимательности специалиста и
          результате после сеанса»
        </blockquote>
        <div className="review-meta">
          <p>Имя клиента будет здесь</p>
          <span>Отзыв будет подтверждён ссылкой</span>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-top">
          <p>05 / 05</p>
          <p>Персональный мастер массажа</p>
        </div>
        <div className="contact-main">
          <p className="section-label">Запись</p>
          <h2 id="contact-title">Познакомимся?</h2>
          <p>
            Здесь появится актуальная ссылка на онлайн-запись или контакт специалиста
            в мессенджере.
          </p>
          <a href="#top">
            Записаться к специалисту <span aria-hidden="true">↗</span>
          </a>
        </div>
        <footer>
          <strong>Специалист</strong>
          <p>Москва · адрес будет здесь</p>
          <p>© 2026 · Прототип портфолио</p>
        </footer>
      </section>
    </main>
  );
}
