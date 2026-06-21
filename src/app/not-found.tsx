import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell empty-state">
      <p className="eyebrow">Signal lost / 404</p>
      <h1>This machine is not in the directory.</h1>
      <p>Return to the work index to choose an operational system.</p>
      <Link className="button primary focus-ring" href="/work">
        View all work
      </Link>
    </main>
  );
}
