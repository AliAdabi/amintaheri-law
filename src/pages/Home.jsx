import Hero         from '../components/sections/Hero';
import PracticeAreas from '../components/sections/PracticeAreas';
import About         from '../components/sections/About';
import StatsBar      from '../components/sections/StatsBar';
import Testimonials  from '../components/sections/Testimonials';
import CtaBanner     from '../components/sections/CtaBanner';
import FAQ           from '../components/sections/FAQ';
import Contact       from '../components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <PracticeAreas />
      <About />
      <StatsBar />
      <Testimonials />
      <CtaBanner />
      <FAQ />
      <Contact />
    </main>
  );
}
