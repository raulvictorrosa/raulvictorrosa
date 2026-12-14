import { Link } from '@tanstack/react-router';

export function NotFoundPage() {
  return (
    <section className="pt-14">
      <h1>Page not found</h1>
      <p className="mt-5 text-[1.3rem]">
        <Link to="/">Go to the home page</Link>
      </p>
    </section>
  );
}
