import { useState } from "react";

const destinations = [
  {
    name: "Neal.fun",
    category: "Experiments",
    url: "https://neal.fun/",
  },
  {
    name: "The Scale of the Universe",
    category: "Learning",
    url: "https://scaleofuniverse.com/",
  },
  {
    name: "The Useless Web",
    category: "Weird",
    url: "https://theuselessweb.com/",
  },
  {
    name: "Pointer Pointer",
    category: "Weird",
    url: "https://pointerpointer.com/",
  },
  {
    name: "Cat Bounce",
    category: "Interactive",
    url: "https://cat-bounce.com/",
  },
  {
    name: "Quick, Draw!",
    category: "Games",
    url: "https://quickdraw.withgoogle.com/",
  },
  {
    name: "Little Alchemy 2",
    category: "Games",
    url: "https://littlealchemy2.com/",
  },
  {
    name: "Paint Toys",
    category: "Games",
    url: "https://paint.toys/",
  },
  {
    name: "NASA Eyes",
    category: "Educational",
    url: "https://eyes.nasa.gov/",
  },
  {
    name: "Radio Garden",
    category: "Exploration",
    url: "https://radio.garden/",
  },
  {
    name: "WindowSwap",
    category: "Exploration",
    url: "https://www.window-swap.com/",
  },
  {
    name: "Memory Toys",
    category: "Games",
    url: "https://memory.toys/",
  },
  {
    name: "Patatap",
    category: "Creative",
    url: "https://www.patatap.com/",
  },
  {
    name: "Sliding Toys",
    category: "Games",
    url: "https://sliding.toys/",
  },
  {
    name: "Weird or Confusing",
    category: "Exploration",
    url: "https://weirdorconfusing.com/",
  },
];

function pickDestination(previous) {
  const choices = destinations.filter(
    (destination) => destination.url !== previous?.url,
  );
  return choices[Math.floor(Math.random() * choices.length)];
}

function App() {
  const [lastDestination, setLastDestination] = useState(null);

  function spin() {
    const destination = pickDestination(lastDestination);
    setLastDestination(destination);
    window.open(destination.url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="roulette">
      <h1>
        Find a better
        <br />
        way to cure your boredom.
      </h1>
      <p className="intro">
        One click takes you somewhere beautiful or useful or completely
        pointless.
      </p>
      <button className="spin-button" type="button" onClick={spin}>
        Try Your Luck!
      </button>
    </main>
  );
}

export default App;
