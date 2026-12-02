import type { PropsWithChildren } from 'react';

import { Container } from './container';

type SectionProps = PropsWithChildren<{
  id: string;
  title: string;
  intro?: string;
}>;

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-24">
      <Container>
        <div className="border-line grid gap-x-8 gap-y-3 border-t pt-8 lg:grid-cols-12">
          <h2
            id={`${id}-title`}
            className="text-[2rem] leading-[1.1] font-medium tracking-[-0.02em] lg:col-span-3"
          >
            {title}
          </h2>
          {intro ? (
            <p className="text-ink-soft max-w-xl text-lg leading-[1.6] text-pretty lg:col-span-9 lg:pt-2">
              {intro}
            </p>
          ) : null}
        </div>
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}
