const metrics = [
  { number: '1+', label: 'Years Exp.', color: 'bg-accent' },
  { number: '8+', label: 'Projects', color: 'bg-light-hover text-dark' },

  { number: '18+', label: 'GitHub.Repos', color: 'bg-dark-hover text-light-hover' },
]

const Metrics = () => {
  return (
    <section className="flex gap-2 sm:gap-4 max-h-20 w-full sm:w-fit">
      {metrics.map((metric) => (
        <article
          key={metric.label}
          className={`${metric.color} rounded-md w-full px-2 sm:px-6 py-3 flex flex-col items-center`}
        >
          <h3 className="text-3xl font-bold ">{metric.number}</h3>
          <p className="uppercase text-xs md:text-sm font-medium opacity-70 font-rajdhani whitespace-nowrap">{metric.label}</p>
        </article>
      ))}
    </section>
  )
}

export default Metrics
