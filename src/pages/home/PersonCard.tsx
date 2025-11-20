const PersonCard = () => {
  return (
    <article className="flex md:flex-col items-center gap-1">
      <div className="size-24 rounded-full overflow-hidden">
        <img src="./photo.png" alt="Denys Skachko" className="w-full h-full object-cover " />
      </div>

      <div className="flex flex-col gap-0.5 sm:1">
        <h2 className="text-sm sm:text-lg font-semibold text-light">Denys Skachko</h2>

      <p className="text-xs sm:text-sm text-light/70">Frontend Developer</p>

      <div className="flex items-center gap-2 text-sm text-light/60">
        <img src="https://flagcdn.com/w20/ua.png" alt="Ukraine flag" className="w-5 h-4 rounded-sm" />
        <span>Ukraine</span>
      </div>
      </div>
    </article>
  )
}

export default PersonCard
