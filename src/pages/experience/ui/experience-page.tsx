import { useLocation } from '@tanstack/react-router';
import { cn } from 'cn';

import { jobs } from '@/entities/job';
import type { Pick } from '@/features/tech-filter';
import { Chips, TechFilter } from '@/features/tech-filter';

/**
 * All roles. With `pick`, roles that used it are outlined with their details open and the others are dimmed.
 * A role id in the URL hash opens and outlines that role.
 */
export function ExperiencePage({ pick }: { pick?: Pick }) {
  const hash = useLocation({ select: (location) => location.hash });
  const matches = pick ? jobs.filter((job) => job.tech.includes(pick)).length : 0;

  return (
    <>
      <section className="pt-14">
        <h1>Experience</h1>
        <p className="mt-5 max-w-[56ch] text-[1.3rem]">
          One line per role. Open the technical details if you want them.
        </p>
        <TechFilter pick={pick} />
        <output className="mt-4 block text-muted-foreground">
          {pick && `${matches} of ${jobs.length} roles used ${pick}. They are outlined below.`}
        </output>
      </section>

      <div className="mt-10">
        {jobs.map((job) => {
          const match = Boolean(pick && job.tech.includes(pick));
          return (
            <article
              key={job.id}
              id={job.id}
              className={cn(
                'grid gap-4 border-t py-8 wide:grid-cols-[200px_1fr] wide:gap-8',
                hash === job.id && 'linked',
                match && 'my-3 rounded-2xl border-2 border-primary p-6',
                pick &&
                  !match &&
                  '[&_b]:text-muted-foreground [&_h2]:text-muted-foreground [&_p]:text-muted-foreground',
              )}
            >
              <div>
                <b>{job.when}</b>
                <div className="text-muted-foreground">{job.where}</div>
              </div>
              <div>
                <h2 className="m-0 text-[1.3rem] wide:m-0">
                  {job.co} · {job.role}
                </h2>
                <p className="mt-2 max-w-[65ch]">{job.plain}</p>
                <details open={match || hash === job.id} className="mt-3">
                  <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-primary">
                    Technical details
                  </summary>
                  <ul className="max-w-[68ch] list-disc pl-5 [&>li+li]:mt-1">
                    {job.more.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <Chips items={job.tech} pick={pick} />
                </details>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
