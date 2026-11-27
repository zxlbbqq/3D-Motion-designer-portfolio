import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import blizkopreview from "@/assets/blizkopreview.webp";
import blizko from "@/assets/blizko.webp";
import Showreel2026preview from "@/assets/Showreel2026preview.webp";
import knotlor from "@/assets/knotlor.webp";
import k1 from "@/assets/knotlor/1.webp";
import k2 from "@/assets/knotlor/2.webp";
import k3 from "@/assets/knotlor/3.webp";
import k4 from "@/assets/knotlor/4.webp";
import k5 from "@/assets/knotlor/5.webp";
import k6 from "@/assets/knotlor/6.webp";
import k7 from "@/assets/knotlor/7.webp";
import k8 from "@/assets/knotlor/8.webp";
import k9 from "@/assets/knotlor/9.webp";
import k10 from "@/assets/knotlor/10.webp";
import k11 from "@/assets/knotlor/11.webp";
import previewepica from "@/assets/previewepica.webp";
import aiavatars from "@/assets/aiavatars.webp";
import elista from "@/assets/elista.webp";
import ed0 from "@/assets/elista-documentation/ed0.webp";
import ed1 from "@/assets/elista-documentation/ed1.webp";
import ed2 from "@/assets/elista-documentation/ed2.webp";
import ed3 from "@/assets/elista-documentation/ed3.webp";
import ed4 from "@/assets/elista-documentation/ed4.webp";
import ed5 from "@/assets/elista-documentation/ed5.webp";
import ed6 from "@/assets/elista-documentation/ed6.webp";
import ed7 from "@/assets/elista-documentation/ed7.webp";
import ed8 from "@/assets/elista-documentation/ed8.webp";
import ed9 from "@/assets/elista-documentation/ed9.webp";
import ed10 from "@/assets/elista-documentation/ed10.webp";
import ed11 from "@/assets/elista-documentation/ed11.webp";
import ed12 from "@/assets/elista-documentation/ed12.webp";
import ed13 from "@/assets/elista-documentation/ed13.webp";
import ed14 from "@/assets/elista-documentation/ed14.webp";
import ed15 from "@/assets/elista-documentation/ed15.webp";
import ed16 from "@/assets/elista-documentation/ed16.webp";
import ed17 from "@/assets/elista-documentation/ed17.webp";
import ed18 from "@/assets/elista-documentation/ed18.webp";
import ed19 from "@/assets/elista-documentation/ed19.webp";
import ed20 from "@/assets/elista-documentation/ed20.webp";
import ed21 from "@/assets/elista-documentation/ed21.webp";
import eb0 from "@/assets/elista-brandbook/eb0.webp";
import eb1 from "@/assets/elista-brandbook/eb1.webp";
import eb2 from "@/assets/elista-brandbook/eb2.webp";
import eb3 from "@/assets/elista-brandbook/eb3.webp";
import eb4 from "@/assets/elista-brandbook/eb4.webp";
import eb5 from "@/assets/elista-brandbook/eb5.webp";
import eb6 from "@/assets/elista-brandbook/eb6.webp";
import eb7 from "@/assets/elista-brandbook/eb7.webp";
import eb8 from "@/assets/elista-brandbook/eb8.webp";
import eb9 from "@/assets/elista-brandbook/eb9.webp";
import eb10 from "@/assets/elista-brandbook/eb10.webp";
import eb11 from "@/assets/elista-brandbook/eb11.webp";
import eb12 from "@/assets/elista-brandbook/eb12.webp";
import eb13 from "@/assets/elista-brandbook/eb13.webp";
import eb14 from "@/assets/elista-brandbook/eb14.webp";
import eb15 from "@/assets/elista-brandbook/eb15.webp";
import eb16 from "@/assets/elista-brandbook/eb16.webp";
import eb17 from "@/assets/elista-brandbook/eb17.webp";
import eb18 from "@/assets/elista-brandbook/eb18.webp";
import eb19 from "@/assets/elista-brandbook/eb19.webp";
import eb20 from "@/assets/elista-brandbook/eb20.webp";
import eb21 from "@/assets/elista-brandbook/eb21.webp";
import eb22 from "@/assets/elista-brandbook/eb22.webp";
import eb23 from "@/assets/elista-brandbook/eb23.webp";
import eb24 from "@/assets/elista-brandbook/eb24.webp";
import eb25 from "@/assets/elista-brandbook/eb25.webp";
import eb26 from "@/assets/elista-brandbook/eb26.webp";
import eb27 from "@/assets/elista-brandbook/eb27.webp";
import eb28 from "@/assets/elista-brandbook/eb28.webp";
import eb29 from "@/assets/elista-brandbook/eb29.webp";
import eb30 from "@/assets/elista-brandbook/eb30.webp";
import eb31 from "@/assets/elista-brandbook/eb31.webp";
import eb32 from "@/assets/elista-brandbook/eb32.webp";
import eb33 from "@/assets/elista-brandbook/eb33.webp";
import eb34 from "@/assets/elista-brandbook/eb34.webp";
import ozon1 from "@/assets/ozon/ozon1.webp";
import ozon2 from "@/assets/ozon/ozon2.webp";
import ozon3 from "@/assets/ozon/ozon3.webp";
import ozon4 from "@/assets/ozon/ozon4.webp";
import ozon5 from "@/assets/ozon/ozon5.webp";
import ozon6 from "@/assets/ozon/ozon6.webp";
import ozon7 from "@/assets/ozon/ozon7.webp";
import higgsfield from "@/assets/higgsfield.webp";
import hf1 from "@/assets/higgsfield-story/hf1.webp";
import hf2 from "@/assets/higgsfield-story/hf2.webp";
import hf3 from "@/assets/higgsfield-story/hf3.webp";
import hf4 from "@/assets/higgsfield-story/hf4.webp";
import hf5 from "@/assets/higgsfield-story/hf5.webp";
import hf6 from "@/assets/higgsfield-story/hf6.webp";
import hf7 from "@/assets/higgsfield-story/hf7.webp";
import hf8 from "@/assets/higgsfield-story/hf8.webp";
import hf9 from "@/assets/higgsfield-story/hf9.webp";
import hf10 from "@/assets/higgsfield-story/hf10.webp";
import hf11 from "@/assets/higgsfield-story/hf11.webp";
import hf12 from "@/assets/higgsfield-story/hf12.webp";
import { useI18n } from "@/lib/i18n";
import { ProjectModal, type ProjectDetail } from "./ProjectModal";

const ease = [0.22, 1, 0.36, 1] as const;

const projects: (ProjectDetail & { span: string })[] = [
  {
    img: higgsfield,
    gallery: [{ type: "video", src: "/videos/higgsfield.mp4" }],
    title: "Higgsfield — Supercomputer",
    client: "Higgsfield AI",
    year: "2026",
    tags: ["AI", "Motion"],
    span: "lg:col-span-5",
    role: { ru: "Моушн-дизайнер", en: "Motion Designer" },
    tools: ["After Effects", "Figma"],
    description: {
      ru: "30-секундный моушн-ролик о Supercomputer от Higgsfield AI. На примере одного запроса он показывает весь путь: что вводит пользователь, что происходит у агента под капотом и какой результат получается в финале.",
      en: "A 30-second motion video about Supercomputer by Higgsfield AI. A single prompt shows the whole journey: what the user types, what happens under the agent's hood, and the result at the end.",
    },
    story: [
      {
        title: { ru: "Начало", en: "The Opening" },
        text: {
          ru: [
            "Первые кадры я решил открыть с помощью узнаваемых деталей **Higgsfield**, а именно логотипа и реального интерфейса продукта, так зритель сразу понимает, где он находится и что от него требуется. Плавные переходы в анимации задают темп всему ролику и следующим кадрам. Запрос и курсор становятся единственным действием пользователя во всём видеоролике, дальше работает агент.",
          ],
          en: [
            "I chose to open with recognisable **Higgsfield** details, namely the logo and the real product interface, so the viewer immediately understands where they are and what is expected of them. Smooth transitions set the pace for the whole video and the shots that follow. The prompt and the cursor are the user's only action in the entire video; from there, the agent does the work.",
          ],
        },
        images: [hf1, hf2, hf3, hf4],
      },
      {
        title: { ru: "Под капотом", en: "Under the Hood" },
        text: {
          ru: [
            "Это центральная часть, и она визуализирует то, что в продукте скрыто. Из запроса вылетают слова - Parse, Analyze, Synthesize, Build и сходятся к центру, так читается план агента, где задача разбивается на шаги из брифа. Линия фирменного цвета даёт ассоциацию с прогрессом работы и выполнением задач из плана агента. Затем, на фоне окон уже найденных сайтов, мы видим, как к каждой подзадаче подбирается модель. В конце блока идут три слоя памяти - Short-term, Long-term и Episodic, то есть агент помнит задачу, бренд и то, что работало раньше. Тип вместо интерфейса, размытие глубиной и ускоряющийся ритм передают ощущение параллельной работы и большого объёма данных.",
          ],
          en: [
            "This is the central part, and it visualises what is hidden inside the product. The words Parse, Analyze, Synthesize and Build fly out of the prompt and converge in the centre. This reads as the agent's plan, where the task is broken down into the steps from the brief. A line in the brand colour evokes work in progress and the completion of tasks from that plan. Then, against windows of websites already found, we see a model being matched to each subtask. The section ends with three layers of memory: Short-term, Long-term and Episodic. In other words, the agent remembers the task, the brand and what worked before. Type instead of interface, depth blur and an accelerating rhythm convey a sense of parallel work and a large volume of data.",
          ],
        },
        images: [hf5, hf6, hf7, hf8],
      },
      {
        title: { ru: "Результат", en: "The Result" },
        text: {
          ru: [
            "Статус working сменяется готовой страницей с кнопками Publish и Open website. Крупный план с кнопкой Open website завершает цепочку действий пользователя. Получается, всё что ему нужно сделать - это ввести запрос и спустя пару мгновений увидеть готовый результат. На экране в финале снова иконка продукта, как и логотип в начале, ролик начинается и заканчивается брендом, поэтому у него есть чёткий старт и точка, которая запоминается.",
            "Ролик доносит принцип работы **SuperComputer** за 30 секунд с помощью одного сквозного запроса. В нём последовательно видны запрос в начале, мышление агента посередине, а именно что у него под капотом и результат в конце, а смысловая нить держится на одном примере, где русскоязычный запрос в начале превращается в готовую страницу в финале.",
          ],
          en: [
            "The working status gives way to a finished page with Publish and Open website buttons. A close-up of the Open website button completes the user's chain of actions. All they need to do is type a prompt and, a few moments later, see the finished result. The final screen shows the product icon again, echoing the logo at the start. The video begins and ends with the brand, giving it a clear start and a memorable closing point.",
            "The video explains how **SuperComputer** works in 30 seconds through a single end-to-end prompt. It shows, in order, the prompt at the beginning, the agent's thinking in the middle (what goes on under its hood) and the result at the end. The narrative thread rests on one example, where a Russian-language prompt at the start turns into a finished page in the finale.",
          ],
        },
        images: [hf9, hf10, hf11, hf12],
      },
    ],
  },
  {
    img: ozon7,
    gallery: [],
    layout: [
      {
        kind: "videos",
        caption: { ru: "Анимация", en: "Animation" },
        align: "left",
        reverse: true,
        wide: "/videos/ozon_horizontal.mp4",
        tall: "/videos/ozon_vertical.mp4",
      },
      {
        kind: "grid",
        caption: { ru: "Ресайзы", en: "Resizes" },
        align: "right",
        bannerImage: ozon3,
        bannerText: {
          ru: "Идея — «финансовый тренажёр»: карта превращается в игровую 3D-трассу, по которой движутся монетки, копилка и цель, показывая ребёнку простой путь от получения денег до их планирования. В работе — 3D-композиция KV, лёгкая анимация ключевого визуала и ресайзы под разные форматы размещения.",
          en: "The idea is a \"financial trainer\": the card turns into a playful 3D track where coins, a piggy bank and a goal move along the route, showing a child a simple path from earning money to planning it. The work includes a 3D KV composition, a light key visual animation, and resizes for multiple placement formats.",
        },
        stackTop: ozon4,
        stackBottom: ozon5,
        tallImage: ozon2,
        wideImage: ozon1,
        footerBanner: ozon6,
      },
    ],
    title: "Ozon Kids Card — KV",
    client: "Ozon",
    year: "2026",
    tags: ["3D", "KV"],
    span: "lg:col-span-7",
    role: { ru: "3D Моушн-дизайнер", en: "3D Motion-designer" },
    tools: ["Blender", "After Effects", "Photoshop"],
    description: {
      ru: "Ключевой визуал рекламной кампании для детской дебетовой карты Ozon — тестовое задание. Карта для детей 6–14 лет, привязанная к родительскому счёту: лимиты, история покупок, первый опыт управления бюджетом.",
      en: "A key visual for an Ozon kids' debit card ad campaign — a test assignment. The card is for children aged 6–14, linked to a parent's account: spending limits, purchase history, a first hands-on experience with budgeting.",
    },
  },
  {
    img: Showreel2026preview,
    gallery: [
      { type: "video", src: "/videos/Showreel2026.mp4" },], 
    title: "Showreel 2026",
    client: "Kirill Kuralov",
    year: "2026",
    tags: ["3D", "Motion"],
    span: "lg:col-span-7",
    role: { ru: "Моушн-дизайнер", en: "Motion-designer" },
    tools: ["Cinema 4D", "Redshift", "Blender", "After Effects", "Photoshop", "Gemini TTS"],
    description: {
      ru: "Шоурил 2026 — видеорассказ о себе и своём пути в 3D и motion-дизайне. Сделан с использованием Cinema 4D, Redshift, Blender и After Effects.",
      en: "Showreel 2026 — a video story about myself and my journey in 3D and motion design. Made with Cinema 4D, Redshift, Blender and After Effects.",
    },
  },
  {
    img: aiavatars,
    gallery: [
      { type: "video", src: "/videos/aiavatars.mp4" },], 
    title: "AI Avatars",
    client: "SPbSUITD",
    year: "2025",
    tags: ["AI", "Motion"],
    span: "lg:col-span-5",
    role: { ru: "AI Моушн-дизайнер", en: "AI Motion-designer" },
    tools: ["HeyGen", "Gemini TTS", "Premiere Pro"],
    description: {
      ru: "Серия AI-аватаров с генеративной озвучкой для онлайн-курсов СПбГУПТД. Аватары сгенерированы через HeyGen, голос синтезирован через Gemini TTS, финальный монтаж в Premiere Pro.",
      en: "A series of AI avatars with generative voiceover for SPbSUITD online courses. Avatars generated via HeyGen, voice synthesized with Gemini TTS, final edit in Premiere Pro.",
    },
  },
  {
    img: previewepica,
    gallery: [],
    layout: [
      {
        caption: { ru: "Голубая упаковка", en: "Blue packaging" },
        align: "left",
        wide: "/videos/1 Horizontal.mp4",
        tall: "/videos/1 Vertical.mp4",
      },
      {
        caption: { ru: "Лавандовая упаковка", en: "Lavender packaging" },
        align: "right",
        wide: "/videos/2 Horizontal.mp4",
        tall: "/videos/2 Vertical.mp4",
      },
      {
        caption: { ru: "Зелёная упаковка", en: "Green packaging" },
        align: "left",
        wide: "/videos/3 Horizontal.mp4",
        tall: "/videos/3 Vertical.mp4",
      },
    ],
    title: "Epica Visuals",
    client: "Epica",
    year: "2025",
    tags: ["3D", "Product"],
    span: "lg:col-span-5",
    role: { ru: "3D Motion-designer", en: "3D Моушн-дизайнер" },
    tools: ["Blender",],
    description: {
      ru: "Серия продуктовых 3D-анимаций для йогуртов EPICA — тестовое задание, где каждый ролик — отдельная визуальная история: динамичная композиция, студийный свет и детальный рендер продукта. Формат адаптирован под соцсети — вертикаль и горизонталь.",
      en: "A series of product 3D animations for EPICA yogurts — a test assignment where each video is a standalone visual story: dynamic composition, studio lighting and detailed product render. Formatted for social media — vertical and horizontal cuts.",
    },
  },
  {
    img: knotlor,
    gallery: [k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11],
    title: "Knotlor CGI",
    client: "Knotlor",
    year: "2024",
    tags: ["3D", "Product"],
    span: "lg:col-span-7",
    role: { ru: "3D-художник / 3D-дизайнер", en: "3D Artist / 3D Designer" },
    tools: ["Cinema 4D", "Redshift", "Blender", "Photoshop"],
    description: {
      ru: "Серия продуктовых визуализаций смесителей для бренда Knotlor. Фокус на материалах, отражениях и студийном освещении — каждый рендер передаёт качество и характер продукта.",
      en: "A series of product visualisations for Knotlor faucets. Focus on materials, reflections and studio lighting — each render conveys the quality and character of the product.",
    },
  },
  {
    img: blizkopreview,
    gallery: [blizko],
    title: "Exhibition Space Website",
    client: "Blizko",
    year: "2023",
    tags: ["UX/UI", "Website"],
    span: "lg:col-span-7",
    role: { ru: "Проектный-менеджер / Исследователь", en: "Project-manager / Researcher" },
    tools: ["Figma", "Photoshop", "Illustrator"],
    description: {
      ru: "Концептуальный сайт для выставочного пространства BLIZKO, созданный с акцентом на атмосферу, визуальную подачу и удобную навигацию. Проект помогает представить пространство как современную культурную площадку и делает акцент на событиях, афише и имиджевом восприятии бренда.",
      en: "A concept website for the BLIZKO exhibition space, designed with a focus on atmosphere, visual presentation, and intuitive navigation. The project presents the space as a modern cultural venue and highlights events, programming, and the brand’s overall image.",
    },
  },
    {
    img: elista,
    gallery: [],
     sliders: [
      {
        title: "Брендбук",
        items: [eb0, eb1, eb2, eb3, eb4, eb5, eb6, eb7, eb8, eb9, eb10, eb11, eb12, eb13, eb14, eb15, eb16, eb17, eb18, eb19, eb20, eb21, eb22, eb23, eb24, eb25, eb26, eb27, eb28, eb29, eb30, eb31, eb32, eb33, eb34],
      },
      {
        title: "Документация",
        items: [ed0, ed1, ed2, ed3, ed4, ed5, ed6, ed7, ed8, ed9, ed10, ed11, ed12, ed13, ed14, ed15, ed16, ed17, ed18, ed19, ed20, ed21],
      },
    ],
    title: "Elista Identity",
    client: "Elista",
    year: "2024",
    tags: ["UX/UI", "Branding"],
    span: "lg:col-span-5",
    role: { ru: "Проектный-менеджер / Исследователь", en: "Project-manager / Researcher" },
    tools: ["Figma", "Photoshop", "Illustrator"],
    description: {
      ru: "Комплексный UX/UI и брендинг проект — мобильное приложение для вовлечения жителей в развитие города и полная айдентика Элисты. От персон и wireframes до UI-кита, брендбука и системы носителей.",
      en: "A full-scale UX/UI and branding project — a civic engagement mobile app for city residents alongside a complete visual identity for Elista. From personas and wireframes to UI kit, brand book, and carrier system.",
    },
  },
];

export function Projects() {
  const { t } = useI18n();
  const [active, setActive] = useState<ProjectDetail | null>(null);

  return (
    <section id="work" className="relative px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease }}
          className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-10 bg-neon" />
              {t.projects.kicker}
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1] tracking-tighter md:text-7xl">
              {t.projects.title1} <span className="italic text-neon">{t.projects.title2}</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">{t.projects.desc}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {projects.map((p, i) => (
            <motion.button
              key={p.title}
              type="button"
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease, delay: (i % 2) * 0.1 }}
              className={`group relative block overflow-hidden rounded-3xl bg-surface text-left ${p.span}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={1280}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-90" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {p.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border px-2 py-0.5 bg-background/60 backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.client} · {p.year}
                  </p>
                </div>

                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-neon text-background transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">
                  <ArrowUpRight className="size-5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
