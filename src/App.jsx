import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Nav, Logos, Watch, Next, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Watch />
        <Next />
        <Final />
      </main>
    </>
  );
}
