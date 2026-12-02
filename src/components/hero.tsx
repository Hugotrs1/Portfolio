import Image from 'next/image';

import { person } from '@/data/profile';
import type { Dictionary } from '@/i18n';

import { Container } from './container';
import { ArrowDown } from './icons';

export function Hero({ hero }: { hero: Dictionary['hero'] }) {
  return (
    <section id="top" className="pt-28 lg:pt-36">
      <Container>
        <div className="animate-rise grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-muted text-lg">{hero.role}</p>
            <h1 className="mt-3 text-[3rem] leading-[1.02] font-medium tracking-[-0.03em] sm:text-[4.5rem]">
              {person.name}
            </h1>
            <p className="text-ink-soft mt-6 max-w-xl text-lg leading-[1.6]">{hero.introduction}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projets"
                className="bg-ink text-paper hover:bg-ink-raised inline-flex h-12 items-center gap-2 rounded-[10px] px-5 text-base font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                {hero.cta}
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${person.email}`}
                className="ring-line hover:bg-paper-deep inline-flex h-12 items-center rounded-[10px] bg-white px-5 text-base ring-1 transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                {person.email}
              </a>
            </div>
          </div>

          <div className="max-w-64 sm:max-w-80 lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <Image
              src="/images/portrait.jpg"
              alt={hero.portraitAlt}
              width={720}
              height={900}
              priority
              sizes="(min-width: 1024px) 30vw, 20rem"
              className="ring-line aspect-[4/5] w-full rounded-2xl object-cover ring-1"
            />
          </div>
        </div>

        <dl className="mt-16 grid gap-x-8 sm:grid-cols-3 lg:mt-24">
          {hero.highlights.map((item) => (
            <div key={item.term} className="border-line border-t py-6">
              <dt className="label text-muted">{item.term}</dt>
              <dd className="mt-1 text-pretty">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
