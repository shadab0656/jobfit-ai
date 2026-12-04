const features = [
  {
    title: "Match score",
    body: "See how closely your resume fits the job description, and why.",
  },
  {
    title: "Missing keywords",
    body: "The exact skills and terms the job asks for that your resume does not show.",
  },
  {
    title: "Rewritten bullets",
    body: "AI suggestions that reword your real experience in the job's language, streamed live.",
  },
  {
    title: "Close the gap",
    body: "Ask how to learn a missing skill and get answers with cited learning resources.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-12 px-6 py-16">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
          JobFit AI
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Match your resume to any job in seconds
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Upload a resume, paste a job description, and see what to change
          before you apply.
        </p>
      </header>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">
          Features
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
