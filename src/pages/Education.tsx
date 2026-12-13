import { useLocation } from '@tanstack/react-router';
import { cn } from 'cn';

import { courses, languages } from '@/data/portfolio';

const cell = 'border-t py-3.5 pr-3 align-top';
const lastCell = 'border-t py-3.5 text-right align-top text-muted-foreground';

export default function EducationPage() {
  const hash = useLocation({ select: (location) => location.hash });

  return (
    <>
      <section className="pt-14">
        <h1>Education and languages</h1>
      </section>
      <div
        id="degree"
        className={cn(
          'mt-10 rounded-2xl border-2 border-transparent bg-muted p-8',
          hash === 'degree' && 'border-primary',
        )}
      >
        <h2 className="m-0 text-[1.3rem] wide:m-0">Bachelor’s degree in Information Systems</h2>
        <p>University of the State of Santa Catarina (UDESC), 2015 – 2022</p>
        <p className="mt-3 max-w-[65ch] text-muted-foreground">
          Final project: MetaReports, a desktop application built with Python, React and Electron that uses the
          MetaTrader 5 API to generate detailed reports for investors.
        </p>
      </div>

      <h2>Courses</h2>
      <table className="w-full border-collapse tabular-nums">
        <tbody>
          {courses.map(({ id, name, school, year }) => (
            <tr
              key={id}
              id={id}
              className={cn(
                hash === id &&
                  'bg-muted outline-2 -outline-offset-2 outline-primary [&>td:first-child]:pl-3 [&>td:last-child]:pr-3',
              )}
            >
              <td className={cell}>
                <b>{name}</b>
                <div className="text-muted-foreground">{school}</div>
              </td>
              <td className={lastCell}>{year}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Teaching</h2>
      <p>Taught “Introduction to WordPress”, a 10-hour extension course at UDESC (2017).</p>

      <h2>Languages</h2>
      <table className="w-full border-collapse tabular-nums">
        <tbody>
          {languages.map(({ name, level }) => (
            <tr key={name}>
              <td className={cell}>
                <b>{name}</b>
              </td>
              <td className={lastCell}>{level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
