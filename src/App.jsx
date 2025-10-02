import Header from "./components/Header";
import About from "./components/About";
import Qualification from "./components/Qualification";
import Skills from "./components/Skill";
import Projects from "./components/Project";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white px-4 md:px-12 py-8 space-y-8">
      <Header />
      <About />
      <div className="grid md:grid-cols-2 gap-6">
        <Qualification />
        <Skills />
      </div>
      <Projects />
    </div>
  );
}
