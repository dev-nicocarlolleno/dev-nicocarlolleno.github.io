import { Home } from './components/Home'
import { profile } from './content/profile'

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <Home />
      </main>
      <footer className="site-footer">
        <span>
          © {year} {profile.name}
        </span>
        <a href="https://github.com/dev-nicocarlolleno/dev-nicocarlolleno.github.io" target="_blank" rel="noreferrer">
          Source on GitHub
        </a>
      </footer>
    </>
  )
}
