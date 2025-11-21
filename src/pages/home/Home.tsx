import Metrics from './Metrics'
import PersonCard from './PersonCard'
import WelcomeMessage from './WelcomeMessage'
import Line from '../../ui/Line'
import LongLink from '../../ui/LongLink'

const Home = () => {
  return (
    <>
      <section className="flex flex-col md:flex-row gap-2 md:gap-10">
        <aside className="w-full items-center md:items-stretch md:w-50 flex md:flex-col justify-between gap-1 px-4">
          <PersonCard />

          <Line />

          <div className="space-y-2 md:mt-auto mb-0">
            <LongLink
              link="https://drive.google.com/file/d/164WUAfym1t6yT30txlNZc0BB67FwRq_3/view?usp=sharing"
              className="bg-light-hover text-dark"
            >
              <span className="hidden sm:block">Download</span>CV
            </LongLink>
            <LongLink link="https://www.linkedin.com/in/denys-skachko/" className="bg-blue-600 flex">
              LinkedIn
            </LongLink>
          </div>

          <div className="hidden md:flex h-19.5  w-[122%] bg-alt mt-[13px] rounded-bl-full" />
        </aside>

        <div className="flex-1 flex flex-col justify-between gap-2 sm:gap-4">
          <WelcomeMessage />

          <section className="flex gap-4">
            <Metrics />
            <div className="flex-1 hidden sm:flex flex-col justify-between gap-2 ">
              <LongLink link="/projects" className="bg-dark-hover h-full">
                Explore <span className="hidden lg:flex">my projects</span>
              </LongLink>
              <LongLink link="/projects" className="bg-accent h-full">
                Contact <span className="hidden lg:flex">me</span>
              </LongLink>
            </div>
          </section>
        </div>
      </section>
    </>
  )
}

export default Home
