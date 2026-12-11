import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, MousePointer2, ShieldCheck, Timer, Wrench } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import s1 from "@/assets/s1.jpg.asset.json";
import s2 from "@/assets/s2.jpg.asset.json";
import s3 from "@/assets/s3.jpg.asset.json";
import s4 from "@/assets/s4.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Клик Сервис — ремонт и сборка ПК" },
      { name: "description", content: "Диагностика, чистка, замена комплектующих и сборка ПК под ваши задачи. Оставьте заявку онлайн." },
      { property: "og:title", content: "Клик Сервис — ремонт и сборка ПК" },
      { property: "og:description", content: "Диагностика, чистка, апгрейд и сборка компьютеров." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { img: s1.url, title: "Чистка ПК и ноутбуков", text: "Убираем пыль, меняем термопасту и проверяем температуры под нагрузкой." },
  { img: s2.url, title: "Сборка ПК", text: "Подбираем детали под ваши задачи и бюджет, тестируем сборку стресс-тестами." },
  { img: s3.url, title: "Замена комплектующих", text: "Устанавливаем SSD, память, видеокарты, блоки питания и другие детали." },
  { img: s4.url, title: "Настройка системы", text: "Устанавливаем Windows, драйверы и программы, устраняем сбои и тормоза." },
];
const steps = [
  { title: "Заявка", text: "Вы описываете проблему или конфигурацию, которую хотите собрать." },
  { title: "Диагностика", text: "Проверяем устройство и согласовываем работы и стоимость." },
  { title: "Ремонт или сборка", text: "Выполняем согласованные работы и тестируем компьютер." },
  { title: "Готово", text: "Возвращаем компьютер и объясняем, что сделали." },
];
const perks = [
  { icon: ShieldCheck, title: "Честная цена", text: "Стоимость согласуем до начала работ" },
  { icon: Timer, title: "Быстро", text: "Большинство задач — за 1–2 дня" },
  { icon: Wrench, title: "Тест под нагрузкой", text: "Отдаём только проверенную технику" },
];
const marquee = ["Диагностика", "Чистка", "Термопаста", "Апгрейд", "SSD", "Видеокарты", "Windows", "Сборка под игры", "Рабочие станции"];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 outline-hidden transition focus:border-primary focus:bg-card focus:ring-3 focus:ring-ring/20";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-transparent bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-primary"><MousePointer2 className="h-5 w-5 fill-current" /></span>
            Клик Сервис
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#services" className="transition-colors hover:text-primary">Услуги</a>
            <a href="#process" className="transition-colors hover:text-primary">Как работаем</a>
            <a href="#request" className="transition-colors hover:text-primary">Заявка</a>
          </nav>
          <a href="#request" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:shadow-glow sm:inline-block">Заявка</a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-linear-to-b from-secondary to-background pt-24">
          <div aria-hidden className="animate-blob absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-primary-glow/20 blur-3xl" />
          <div aria-hidden className="animate-blob absolute -right-20 top-0 h-[520px] w-[520px] rounded-full bg-primary/15 blur-3xl [animation-delay:-6s]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 md:grid-cols-2 md:pb-24">
            <div className="reveal order-2 md:order-1">
              <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:text-8xl">
                Ремонт и <span className="text-gradient">сборка ПК</span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground sm:text-xl">Диагностика, чистка и апгрейд. Честно, быстро и с проверкой под нагрузкой.</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#request" className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-8 py-4 font-bold shadow-glow transition hover:-translate-y-0.5 hover:border-primary">
                  Оставить заявку <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
                {perks.map((p) => (
                  <div key={p.title} className="min-w-0">
                    <p.icon className="h-5 w-5 text-primary" />
                    <p className="mt-2 text-sm font-semibold leading-tight">{p.title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal relative order-1 md:order-2 [transition-delay:150ms]">
              <div aria-hidden className="absolute inset-10 rounded-full bg-primary/25 blur-3xl" />
              <img src={hero.url} alt="Материнская плата компьютера" fetchPriority="high"
                className="animate-float relative mx-auto w-full max-w-[520px] mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />
              <div className="animate-float absolute bottom-10 left-0 hidden items-center gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-glow backdrop-blur sm:flex [animation-delay:-3s]">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-4 w-4" /></span>
                <p className="text-sm font-semibold">Стресс-тест пройден</p>
              </div>
            </div>
          </div>
        </section>

        <div className="border-y border-border bg-card py-5">
          <div className="flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 gap-10 pr-10">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap text-lg font-bold text-muted-foreground">{m}<span className="text-primary">✦</span></span>
              ))}
            </div>
          </div>
        </div>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-28">
          <h2 className="reveal text-4xl font-extrabold tracking-tighter md:text-6xl">Наши услуги</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <a key={s.title} href="#request" style={{ transitionDelay: `${i * 100}ms` }}
                className="reveal group flex flex-col overflow-hidden rounded-3xl border border-border bg-card hover:-translate-y-2 hover:border-primary/40 hover:shadow-glow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Заказать <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="request" className="relative scroll-mt-20 overflow-hidden border-t border-border bg-linear-to-br from-secondary via-background to-secondary py-20 md:py-28">
          <div aria-hidden className="animate-blob absolute right-0 top-10 h-96 w-96 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
            <div id="process" className="scroll-mt-20">
              <h2 className="reveal text-4xl font-extrabold tracking-tighter md:text-6xl">Как работаем</h2>
              <ol className="mt-10">
                {steps.map((s, i) => (
                  <li key={s.title} style={{ transitionDelay: `${i * 120}ms` }} className="reveal relative flex gap-5 pb-8 last:pb-0">
                    {i < steps.length - 1 && <span aria-hidden className="absolute left-[18px] top-10 bottom-0 w-px bg-linear-to-b from-primary/50 to-border" />}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/30 bg-card text-sm font-bold text-primary">{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-extrabold tracking-tight">{s.title}</h3>
                      <p className="mt-1 text-muted-foreground">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="reveal rounded-[2rem] border border-border bg-card p-6 shadow-glow sm:p-10 [transition-delay:150ms]">
              <h2 className="text-3xl font-extrabold tracking-tighter sm:text-5xl">Заявка на ремонт</h2>
              <p className="mt-2 text-muted-foreground">Опишите задачу и оставьте номер для связи.</p>
              {sent ? (
                <div className="mt-8 grid place-items-center rounded-2xl bg-secondary p-10 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground"><Check /></span>
                  <p className="mt-4 text-xl font-extrabold">Заявка отправлена</p>
                  <p className="mt-2 text-muted-foreground">Мы свяжемся с вами в ближайшее время.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-8 grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-semibold">Имя<input required name="name" placeholder="Как к вам обращаться" className={field} /></label>
                    <label className="grid gap-2 text-sm font-semibold">Телефон<input required type="tel" name="phone" placeholder="+7 (___) ___-__-__" className={field} /></label>
                  </div>
                  <label className="grid gap-2 text-sm font-semibold">Услуга
                    <select name="service" required defaultValue="" className={field}>
                      <option value="" disabled>Выберите услугу</option>
                      {["Диагностика", ...services.map((s) => s.title), "Другое"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-semibold">Описание задачи<textarea name="message" rows={4} placeholder="Что нужно сделать? Укажите модель, если знаете." className={field} /></label>
                  <label className="flex items-center gap-3 text-sm text-muted-foreground"><input required type="checkbox" className="h-4 w-4 accent-primary" />Даю согласие на обработку данных</label>
                  <button type="submit" className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 sm:w-auto sm:justify-self-start">
                    Отправить заявку <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">© Клик Сервис · Ремонт и сборка ПК</footer>
    </div>
  );
}
