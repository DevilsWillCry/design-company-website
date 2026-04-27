import QuoteInfo from "../../QuoteInfo";

function OperatingPrinciples() {
  return (
    <div className="relative w-full h-full bg-carbon pr-10 pl-10 pt-10 pb-10 flex flex-col items-start justify-between">
      <QuoteInfo
        className="text-cream-warm"
        quote={"02 Operating Principles"}
        dot={true}
      />
      <span className="absolute top-15 right-10 text-cream-warm">
        Six rules — not infinitely flexible
      </span>
      <div className="grid grid-cols-1 grid-rows-6 w-full h-full pt-10 gap-10 max-md:grid-rows-1">
        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm border-b-2 border-bone max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">01</span>
          <h1 className="text-7xl max-md:text-5xl">Slow on purpose</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xl">
            We refuse projects sooner than we deliver them late.
          </p>
        </div>
        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm border-b-2 border-bone max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">02</span>
          <h1 className="text-7xl max-md:text-5xl">Three drafts, never thirty</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xls">
            If a direction isn't right by the third pass, the brief is wrong,
            not the work.
          </p>
        </div>
        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm border-b-2 border-bone max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">03</span>
          <h1 className="text-7xl max-md:text-5xl">Print the file</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xl">
            Every screen design exists on paper, at scale, on a wall, before it
            ships.
          </p>
        </div>
        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm border-b-2 border-bone max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">04</span>
          <h1 className="text-7xl max-md:text-5xl">The senior designer is on the call</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xl">
            No producer-as-translator, no junior smokescreen. The person doing
            the work is in the room.
          </p>
        </div>

        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm border-b-2 border-bone max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">05</span>
          <h1 className="text-7xl max-md:text-5xl">Plain language</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xl"> 
            We will use the word 'logo' in front of clients. We will not use the
            word 'synergy' anywhere.
          </p>
        </div>
        <div className="grid grid-cols-3  grid-rows-1 text-cream-warm max-md:grid-cols-1 max-md:gap-5">
          <span className="text-7xl text-accent max-md:text-5xl">06</span>
          <h1 className="text-7xl max-md:text-5xl">Make it last</h1>
          <p className="text-3xl text-gray-300 max-md:text-2xl">
            If it can't survive a second creative director, we haven't finished.
          </p>
        </div>
      </div>
    </div>
  );
}

export default OperatingPrinciples;
