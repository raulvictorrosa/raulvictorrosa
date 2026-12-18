import { Link } from '@tanstack/react-router';

import { jobs } from '@/entities/job';
import { areas } from '@/entities/skill-area';
import type { Pick } from '@/features/tech-filter';
import { Chips, chipClass, TechFilter } from '@/features/tech-filter';
import { Badge } from '@/shared/ui';

/** Skill areas and their tools. With `pick`, it also lists links to the roles that used it. */
export function SkillsPage({ pick }: { pick?: Pick }) {
  return (
    <>
      <section className="pt-14">
        <h1>What I do, and with what</h1>
        <p className="mt-5 max-w-[56ch] text-[1.3rem]">
          Plain language first. Pick a technology to see where I used it.
        </p>
        <TechFilter pick={pick} />
      </section>

      <div aria-live="polite">
        {pick && (
          <div className="mt-10 rounded-2xl bg-muted p-8">
            <h2 className="m-0 text-[1.3rem] wide:m-0">Where I used {pick}</h2>
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {jobs
                .filter((job) => job.tech.includes(pick))
                .map((job) => (
                  <li key={job.id} className="flex">
                    <Badge asChild variant="secondary" className={`${chipClass} underline`}>
                      <Link to="/experience" search={{ t: pick }} hash={job.id}>
                        <span className="text-primary">
                          {job.co}: {job.when}
                        </span>
                      </Link>
                    </Badge>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-12">
        {areas.map(({ title, text, proof, tools }) => (
          <div className="grid gap-4 border-t py-8 wide:grid-cols-[340px_1fr] wide:gap-10" key={title}>
            <h2 className="m-0 text-[1.3rem] wide:m-0">{title}</h2>
            <div>
              <p className="max-w-[62ch]">{text}</p>
              <p className="max-w-[62ch] text-muted-foreground">{proof}</p>
              <Chips items={tools} pick={pick} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
