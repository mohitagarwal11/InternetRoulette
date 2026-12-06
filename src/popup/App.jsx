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
    <main className="min-h-[275px] min-w-[300px] overflow-hidden bg-roulette-paper p-5 font-roulette-serif text-roulette-ink">
      <h1 className="my-[15px] max-w-[300px] text-[38px] leading-[0.98] font-normal tracking-[-0.045em]">
        Feeling bored?
      </h1>
      <p className="m-0 max-w-[275px] font-roulette-sans text-[15px] leading-[1.45] text-roulette-muted">
        This button takes you somewhere beautiful, useful or completely
        pointless.
      </p>
      <button
        className="mt-[31px] flex w-full cursor-pointer items-center justify-center rounded-[3px] border-0 bg-roulette-button px-[17px] py-[15px] font-roulette-sans text-[15px] leading-none font-bold text-roulette-button-text shadow-roulette transition-[transform,box-shadow] duration-150 ease-roulette hover:-translate-x-px hover:-translate-y-px hover:shadow-roulette-hover active:translate-x-[2px] active:translate-y-[2px] active:shadow-roulette-active"
        type="button"
        onClick={spin}
      >
        Try Your Luck!
      </button>
      <p className="my-4">
        Your last destination:{" "}
        {lastDestination ? (
          <a
            className="text-[#0000ee] underline visited:text-[#551a8b]"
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
