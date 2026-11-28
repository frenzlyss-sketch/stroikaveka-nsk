"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, MapPin, Phone } from "lucide-react";

const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

const TARIFFS = [
  {
    id: "cosmetic",
    title: "Базовый / White Box",
    ratePerSqm: 11000,
    weeksBase: 4,
    summary: "Стяжка, штукатурка по маякам, разводка электрики и сантехники.",
  },
  {
    id: "turnkey",
    title: "Капитальный под ключ",
    ratePerSqm: 16500,
    weeksBase: 7,
    summary: "Полный цикл чистовых работ с укладкой кварцвинила, керамогранита и покраской.",
  },
  {
    id: "design",
    title: "Дизайнерский проект + Ремонт",
    ratePerSqm: 25000,
    weeksBase: 10,
    summary: "Авторский надзор, теневые профили, скрытые двери и сложная геометрия света.",
  },
];

const MAX_URL = "https://max.ru/u/f9LHodD0cOIwwSU1ihBRDejFrNxZVChOqCJAUNp_0X6LQSqNH2WxXjsqFt0";

export default function StroikaVekaShowcase() {
  const [area, setArea] = useState(64);
  const [tariffId, setTariffId] = useState(TARIFFS[1].id);

  const tariff = TARIFFS.find((t) => t.id === tariffId) ?? TARIFFS[1];

  const budget = useMemo(
    () => (Math.round((area * tariff.ratePerSqm) / 5000) * 5000).toLocaleString("ru-RU"),
    [area, tariff]
  );

  const estWeeks = useMemo(
    () => Math.max(3, Math.round(tariff.weeksBase + (area - 45) / 22)),
    [area, tariff]
  );

  const tgText = encodeURIComponent(
    `Здравствуйте! Нужен расчет ремонта (${tariff.title}), площадь ${area} м² в Новосибирске.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE1EA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="leading-none">
            <span className="font-arch text-xl sm:text-2xl font-bold tracking-[-0.02em] uppercase whitespace-nowrap block">
              Стройка Века
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#4B5563] block mt-1 whitespace-nowrap">
              Новосибирск · ул. Немировича-Данченко, 156
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.16em] text-[#4B5563]">
            <a href="#calc" className="hover:text-[#111827] transition-colors">
              Смета
            </a>
            <a href="#stages" className="hover:text-[#111827] transition-colors">
              Этапы
            </a>
            <a href="#contacts" className="hover:text-[#111827] transition-colors">
              Контакты
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:+73833050371"
              className="hidden sm:inline-block text-xs font-medium tabular-nums text-[#111827] hover:text-[#1D4ED8] whitespace-nowrap"
            >
              8 (383) 305-03-71
            </a>
            <a
              href={`https://t.me/stroikaveka54?text=${tgText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
            >
              Замер в Telegram
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Architectural Blueprint Split Hero */}
        <section id="top" className="border-b border-[#DCE1EA]">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-semibold">
                Договор, смета и поэтапная приемка
              </p>

              <h1 className="font-arch text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.04] tracking-[-0.03em]">
                Ремонт квартир в Новосибирске с контролем бюджета
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] max-w-xl">
                Выполняем полный комплекс ремонтных и дизайнерских работ под
                ключ. Фиксируем стоимость в договоре до начала демонтажа и ведем
                фотоотчетность по каждому этапу.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#DCE1EA]">
                {[
                  { k: "от 11 000 ₽", v: "за м² по смете" },
                  { k: "4.9", v: "рейтинг в 2ГИС" },
                  { k: "5 этапов", v: "поэтапной оплаты" },
                ].map((stat) => (
                  <div key={stat.k}>
                    <span className="font-arch text-2xl sm:text-3xl font-bold tabular-nums block">
                      {stat.k}
                    </span>
                    <span className="text-xs text-[#4B5563]">{stat.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.9, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="border border-[#DCE1EA] bg-[#F4F5F7] overflow-hidden aspect-[16/10] group">
                <Image
                  src={asset("/images/hero-interior.webp")}
                  alt="Готовый интерьер квартиры Стройка Века в Новосибирске"
                  width={1376}
                  height={768}
                  priority
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Renovation Budget Estimator */}
        <section id="calc" className="py-20 lg:py-28 bg-[#F4F5F7] border-b border-[#DCE1EA]">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 bg-white border border-[#DCE1EA] p-7 sm:p-10 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-semibold mb-2">
                  Калькулятор работ
                </p>
                <h2 className="font-arch text-3xl sm:text-4xl font-bold">
                  Предварительный расчет по площади
                </h2>
              </div>

              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#4B5563] font-semibold">
                    Площадь квартиры или дома
                  </span>
                  <span className="font-arch text-3xl font-bold text-[#1D4ED8] tabular-nums">
                    {area} м²
                  </span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={160}
                  step={1}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-[#1D4ED8] cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <span className="block text-xs uppercase tracking-[0.16em] text-[#4B5563] font-semibold">
                  Уровень комплектации
                </span>
                {TARIFFS.map((t) => {
                  const sel = t.id === tariffId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTariffId(t.id)}
                      className={`w-full p-5 border text-left transition-colors cursor-pointer ${
                        sel
                          ? "border-[#1D4ED8] bg-[#EFF6FF]"
                          : "border-[#DCE1EA] bg-white hover:border-[#111827]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-arch text-lg font-semibold">
                          {t.title}
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-[#1D4ED8]">
                          {t.ratePerSqm.toLocaleString("ru-RU")} ₽/м²
                        </span>
                      </div>
                      <p className="text-sm text-[#4B5563] mt-1">{t.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#111827] text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#93C5FD] font-semibold">
                  Итог ориентира работ
                </p>
                <p className="font-arch text-4xl sm:text-5xl font-bold tabular-nums">
                  {budget} ₽
                </p>
                <p className="text-sm text-[#D1D5DB]">
                  Ориентировочный срок выполнения: около {estWeeks} недель с
                  фиксированным графиком этапов.
                </p>

                <ul className="space-y-3 pt-4 border-t border-white/15 text-sm text-[#E5E7EB]">
                  {[
                    "Инженерный выезд и лазерный обмер по Новосибирску",
                    "Детальная ведомость черновых и чистовых материалов",
                    "Отчеты с объекта в Telegram и мессенджер MAX",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://t.me/stroikaveka54?text=${tgText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#2563EB] transition-colors"
                >
                  Получить точную смету в Telegram
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={MAX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-3.5 border border-white/25 text-xs uppercase tracking-[0.18em] hover:border-white transition-colors"
                >
                  Написать в MAX
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stages */}
        <section id="stages" className="py-20">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#DCE1EA]">
            {[
              {
                num: "01",
                title: "Без переделок",
                desc: "Инженеры проверяют геометрию стен, углы 90 градусов и скрытые коммуникации до начала отделки.",
              },
              {
                num: "02",
                title: "Бюджет под контролем",
                desc: "Фиксированная смета без внезапного роста стоимости в середине ремонта.",
              },
              {
                num: "03",
                title: "Уникальный дизайн",
                desc: "Реализуем сложные проекты с теневыми плинтусами, подсветками и нестандартными узлами.",
              },
            ].map((s, idx) => (
              <div
                key={s.num}
                className={`p-8 space-y-3 ${idx < 2 ? "md:border-r border-[#DCE1EA]" : ""}`}
              >
                <span className="font-arch text-2xl font-bold text-[#1D4ED8] tabular-nums block">
                  {s.num}
                </span>
                <h3 className="font-arch text-xl font-bold">{s.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="contacts"
        className="mt-auto bg-[#111827] text-white py-14 border-t border-[#1F2937]"
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <span className="font-arch text-2xl font-bold uppercase block whitespace-nowrap">
              Стройка Века
            </span>
            <p className="text-sm text-[#9CA3AF] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
              <span>г. Новосибирск, ул. Немировича-Данченко, 156, офис 9, 2 этаж</span>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF] mb-3">
              Отдел смет
            </p>
            <a href="tel:+73833050371" className="flex items-center gap-2 hover:text-[#93C5FD] tabular-nums">
              <Phone className="w-4 h-4 text-[#1D4ED8]" />
              8 (383) 305-03-71
            </a>
            <a href="tel:+73832078419" className="flex items-center gap-2 text-[#D1D5DB] hover:text-[#93C5FD] tabular-nums">
              <Phone className="w-4 h-4 text-[#9CA3AF]" />
              +7 (383) 207-84-19
            </a>
            <p className="text-[#9CA3AF] pt-1">sales@stroikaveka54.ru</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
              Связаться с офисом
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://t.me/stroikaveka54"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.14em] font-semibold"
              >
                Telegram @stroikaveka54
              </a>
              <a
                href={MAX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 border border-white/25 text-xs uppercase tracking-[0.14em]"
              >
                MAX
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
