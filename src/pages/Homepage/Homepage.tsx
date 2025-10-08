import About from "./components/About";
import Activities from "./components/Activities";
import Hero from "./components/Hero";
import Teachers from "./components/Teachers";

const Homepage = () => {
  return (
    <div className="mx-auto min-h-screen w-full">
      <Hero/>
      <About/>
      <Teachers/>
      <Activities/>
    </div>
  );
};

export default Homepage;
