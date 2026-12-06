import { Link } from '@tanstack/react-router'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { areas, jobs } from '@/data/portfolio'

export default function HomePage() {
  return (
    <>
      <section className="grid items-center gap-4 pt-8 wide:grid-cols-[1fr_300px] wide:gap-12 wide:pt-16">
        <div>
          <h1>Senior Frontend Engineer in Lisbon</h1>
          <p className="mt-5 max-w-[56ch] text-[1.3rem]">
            I’m Raul. I build web applications with React and TypeScript that stay easy to change:
            clear structure, solid tests and accessible screens.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:raulvictorrosa@gmail.com">Email me</a>
            </Button>
            <Button asChild variant="outline">
              <a href="/raul-rosa-resume.pdf" download>
                Download résumé (PDF)
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-muted-foreground">
            <span>
              <b>10+ years</b> in web development
            </span>
            <span>Portuguese, English, some Spanish</span>
          </div>
        </div>
        <img
          src="https://github.com/raulvictorrosa.png?size=600"
          alt="Raul Rosa"
          width={300}
          height={375}
          className="-order-1 aspect-4/5 w-full max-w-[220px] rounded-2xl object-cover wide:order-none wide:max-w-none"
        />
      </section>

      <h2>Career so far</h2>
      <div className="mt-2 flex flex-col gap-[3px] xwide:flex-row">
        {jobs.map((job) => (
          <Link
            key={job.id}
            to="/experience"
            hash={job.id}
            className={cn(
              'min-w-0 rounded-lg border border-input bg-muted px-2.5 py-3.5 text-[0.85rem] leading-[1.35] text-foreground no-underline hover:border-primary hover:bg-primary hover:text-primary-foreground xwide:basis-0',
              job.id === 'diy' && 'border-primary bg-primary text-primary-foreground',
            )}
            style={{ flexGrow: job.weight }}
          >
            <b className="block text-[0.95rem]">{job.short}</b>
            {job.when.match(/\d{4}/)?.[0]}
          </Link>
        ))}
      </div>

      <h2>What I can do for your team</h2>
      {areas.slice(0, 3).map(([title, text, proof]) => (
        <div
          className="grid gap-4 border-t py-8 wide:grid-cols-[340px_1fr] wide:gap-10"
          key={title}
        >
          <h3>{title}</h3>
          <div>
            <p className="max-w-[62ch]">{text}</p>
            <p className="max-w-[62ch] text-muted-foreground">{proof}</p>
          </div>
        </div>
      ))}
      <p>
        <Link to="/skills">See all skills and the tools behind them</Link>
      </p>
    </>
  )
}
