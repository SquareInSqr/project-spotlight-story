import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, Check, Cpu, Fan, HardDrive, MonitorCog, ShieldCheck, Sparkles, Timer, Wrench,
} from "lucide-react";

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
  { icon: Fan, title: "Чистка ПК и ноутбуков", text: "Убираем пыль, меняем термопасту и проверяем температуры под нагрузкой." },
  { icon: Cpu, title: "Сборка ПК", text: "Подбираем детали под ваши задачи и бюджет, тестируем сборку стресс-тестами." },
  { icon: HardDrive, title: "Замена комплектующих", text: "Устанавливаем SSD, память, видеокарты, блоки питания и другие детали." },
  { icon: MonitorCog, title: "Настройка системы", text: "Устанавливаем Windows, драйверы и программы, устраняем сбои и тормоза." },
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

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="animate-blob absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-primary/25 blur-3xl" />
        <div className="animate-blob absolute right-[-10%] top-40 h-[420px] w-[420px] rounded-full bg-primary-glow/20 blur-3xl [animation-delay:-5s]" />
        <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">К</span>
            Клик Сервис
          </a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#services" className="transition-colors hover:text-foreground">Услуги</a>
            <a href="#process" className="transition-colors hover:text-foreground">Как работаем</a>
            <a href="#request" className="transition-colors hover:text-foreground">Заявка</a>
          </nav>
          <a href="#request" className="rounded-full bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105">Оставить заявку</a>
        </div>
      </header>

      <main id="top" className="relative">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:pt-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> Сервисный центр компьютерной техники
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
              Ремонт и <span className="text-gradient">сборка ПК</span> без лишних слов
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Диагностика, чистка и апгрейд. Соберём компьютер мечты или вернём к жизни старый.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#request" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">
                Оставить заявку <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#services" className="rounded-full border border-border px-7 py-3.5 font-semibold transition-colors hover:bg-secondary">Услуги</a>
            </div>
          </div>

          <div className="reveal relative mx-auto h-[420px] w-full max-w-md [transition-delay:150ms]">
            <div className="animate-float absolute inset-x-8 top-6 rounded-3xl border border-border bg-card/80 p-6 shadow-glow backdrop-blur">
              <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Диагностика</span><span className="text-accent">● online</span></div>
              {[["CPU", 42, "62°C"], ["GPU", 68, "71°C"], ["RAM", 35, "16 ГБ"], ["SSD", 88, "OK"]].map(([n, v, t]) => (
                <div key={n} className="mt-5">
                  <div className="flex justify-between text-sm"><span>{n}</span><span className="text-muted-foreground">{t}</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-gradient-primary" style={{ width: `${v}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="animate-float absolute -left-2 bottom-10 rounded-2xl border border-border bg-card/90 px-5 py-4 backdrop-blur [animation-delay:-2s]">
              <p className="text-xs text-muted-foreground">Температура после чистки</p>
              <p className="font-display text-2xl font-bold text-accent">−18°C</p>
            </div>
            <div className="animate-float absolute -right-2 bottom-0 flex items-center gap-3 rounded-2xl border border-border bg-card/90 px-5 py-4 backdrop-blur [animation-delay:-4s]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><Check className="h-4 w-4" /></span>
              <p className="text-sm font-semibold">Стресс-тест пройден</p>
            </div>
          </div>
        </section>

        <div className="border-y border-border bg-card/40 py-5">
          <div className="flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 gap-12 pr-12">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-lg text-muted-foreground">{m}<span className="text-primary">✦</span></span>
              ))}
            </div>
          </div>
        </div>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <h2 className="reveal font-display text-4xl font-bold md:text-5xl">Наши <span className="text-gradient">услуги</span></h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {services.map((s, i) => (
              <a key={s.title} href="#request" style={{ transitionDelay: `${i * 90}ms` }}
                className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-8 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:bg-primary/25" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-primary transition-all duration-500 group-hover:rotate-12 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-muted-foreground">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">Заказать <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </a>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {perks.map((p, i) => (
              <div key={p.title} style={{ transitionDelay: `${i * 90}ms` }} className="reveal flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-5">
                <p.icon className="h-6 w-6 shrink-0 text-accent" />
                <div><p className="font-semibold">{p.title}</p><p className="text-sm text-muted-foreground">{p.text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <h2 className="reveal font-display text-4xl font-bold md:text-5xl">Как <span className="text-gradient">работаем</span></h2>
          <ol className="relative mt-12 grid gap-5 md:grid-cols-4">
            <div aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-primary opacity-40 md:block" />
            {steps.map((s, i) => (
              <li key={s.title} style={{ transitionDelay: `${i * 120}ms` }} className="reveal relative">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-border bg-card font-display text-xl font-bold text-gradient">0{i + 1}</span>
                <h3 className="mt-6 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="request" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <div className="reveal relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 md:p-14">
            <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />
            <div className="relative grid gap-10 md:grid-cols-[1fr_1.3fr]">
              <div>
                <h2 className="font-display text-4xl font-bold">Заявка на <span className="text-gradient">ремонт</span></h2>
                <p className="mt-4 text-muted-foreground">Опишите задачу и оставьте номер — перезвоним и всё уточним.</p>
              </div>
              {sent ? (
                <div className="grid place-items-center rounded-2xl border border-border bg-secondary/50 p-10 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><Check /></span>
                  <p className="mt-4 font-display text-xl font-bold">Заявка отправлена</p>
                  <p className="mt-2 text-muted-foreground">Мы свяжемся с вами в ближайшее время.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">Имя<input required name="name" className="rounded-xl border border-input bg-background/60 px-4 py-3 outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/30" /></label>
                    <label className="grid gap-2 text-sm">Телефон<input required type="tel" name="phone" placeholder="+7" className="rounded-xl border border-input bg-background/60 px-4 py-3 outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/30" /></label>
                  </div>
                  <label className="grid gap-2 text-sm">Услуга
                    <select name="service" required defaultValue="" className="rounded-xl border border-input bg-background/60 px-4 py-3 outline-hidden focus:border-primary">
                      <option value="" disabled>Выберите услугу</option>
                      {["Диагностика", ...services.map((s) => s.title), "Другое"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm">Описание задачи<textarea name="message" rows={4} className="rounded-xl border border-input bg-background/60 px-4 py-3 outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/30" /></label>
                  <label className="flex items-center gap-3 text-sm text-muted-foreground"><input required type="checkbox" className="h-4 w-4 accent-primary" />Даю согласие на обработку персональных данных</label>
                  <button type="submit" className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
                    Отправить заявку <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Клик Сервис · Ремонт и сборка ПК</footer>
    </div>
  );
}
