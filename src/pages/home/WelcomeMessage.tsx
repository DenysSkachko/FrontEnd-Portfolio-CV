const WelcomeMessage = () => {
  return (
    <section className="flex flex-col bg-dark-hover rounded-md px-2 sm:px-8 py-2 sm:py-6 text-light-hover text-md sm:text-[17px]">
      <h2 className="text-5xl bg-accent w-fit rounded-tr-3xl pl-1 pr-4">Welcome</h2>
      <p className="font-rajdhani">
        to my portfolio. I’m a frontend developer working in the JavaScript ecosystem, including React, Next.js, and
        TypeScript. I have a broad set of technologies that are useful in modern development. In my work, I mainly use
        Tailwind CSS.
      </p>
      <p className="indent-8 font-rajdhani">
        My portfolio includes more than eight full projects I’ve built, and even more smaller tasks or projects with
        basic functionality. Here you can explore my projects, learn about the technologies I use, and find out more
        about me. I’d be glad to discuss possible collaboration in a call or video meeting — you can contact me through
        any social network listed on the site.
      </p>
    </section>
  )
}

export default WelcomeMessage
