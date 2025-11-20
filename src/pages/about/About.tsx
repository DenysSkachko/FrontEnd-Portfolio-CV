import { aboutData } from '../../data/about'
import SectionTitle from '../../ui/SectionTitle'
import AboutCard from './AboutCard'

const About = () => {
  return (
    <section className="flex flex-col gap-4">
      <section>
        <SectionTitle title="Education"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {aboutData.education.map((item, idx) => (
            <AboutCard key={idx} {...item} type="edu" />
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Work"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {aboutData.work.map((item, idx) => (
            <AboutCard key={idx} {...item} type="work" />
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Languages"/>
        <div className="flex gap-3">
          {aboutData.languages.map((item, idx) => (
            <AboutCard key={idx} {...item} type="lang" />
          ))}
        </div>
      </section>
    </section>
  )
}

export default About
