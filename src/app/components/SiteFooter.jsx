export default function SiteFooter() {
  return (
    <footer className="bg-ink pb-12 text-paper/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-paper/15 px-5 pt-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="display text-lg text-paper">Anthony Zaino</p>
        <p className="mono text-[0.74rem]">
          © {new Date().getFullYear()} · Built with Next.js, deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
