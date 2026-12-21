import { useLocale } from './i18n/useLocale'
import { useReveal } from './hooks/useReveal'
import Header from './components/Header'
import Hero from './components/Hero'
import Game from './components/Game'
import Classes from './components/Classes'
import Campus from './components/Campus'
import Systems from './components/Systems'
import Requirements from './components/Requirements'
import Faq from './components/Faq'
import Enroll from './components/Enroll'
import Footer from './components/Footer'

export default function App() {
  const { t } = useLocale()
  useReveal()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-cloud px-4 py-3 font-semibold text-abyss focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="overflow-x-clip">
        <Hero />
        <Game />
        <Classes />
        <Campus />
        <Systems />
        <Requirements />
        <Faq />
        <Enroll />
      </main>
      <Footer />
    </>
  )
}
