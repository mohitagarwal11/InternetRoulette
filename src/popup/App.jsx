import { useState } from "react";
import destinations from "../data/destinations";

function pickDestination(previous) {
  const choices = destinations.filter(
    (destination) => destination.url !== previous?.url,
  );
  return choices[Math.floor(Math.random() * choices.length)];
}

function App() {
  const [lastDestination, setLastDestination] = useState(() => {
    const lastUrl = window.localStorage.getItem("lastDestinationUrl");
    return (
      destinations.find((destination) => destination.url === lastUrl) ?? null
    );
  });

  function spin() {
    const destination = pickDestination(lastDestination);
    setLastDestination(destination);
    window.localStorage.setItem("lastDestinationUrl", destination.url);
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
      <p>
        Your last destination:{" "}
        {lastDestination ? (
          <a
            href={lastDestination.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {lastDestination.name}
          </a>
        ) : (
          "None yet"
        )}
      </p>
    </main>
  );
}

export default App;
