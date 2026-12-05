import { useState } from "react";
import destinations from "../data/destinations";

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
        One click takes you somewhere beautiful, useful or completely pointless.
      </p>
      <button className="spin-button" type="button" onClick={spin}>
        Try Your Luck!
      </button>
    </main>
  );
}

export default App;
