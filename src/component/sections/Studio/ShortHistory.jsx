import QuoteInfo from "../../QuoteInfo";

function ShortHistory() {
  return (
    <div className="bg-cream-warm w-full h-full pl-10 pr-10 pt-10 pb-10 flex flex-col items-start justify-between">
      <div className="w-full h-full flex flex-row items-start justify-between gap-30 max-md:flex-col-reverse max-md:items-start ">
        <span className="relative w-1/3 h-190 bg-clay-soft max-md:w-full max-md:h-80">
          <sub className="absolute bottom-3 left-3 bg-[rgba(16,15,15,0.7)] text-cream-warm p-3">
            STUDIO-REDCHURCH-01 . JPG
          </sub>
        </span>
        <div className="flex flex-col items-start justify-start w-2/3 max-md:w-full">
          <QuoteInfo
            className="text-black"
            quote={"01 A short history"}
            dot={true}
          />
          <h1 className="text-8xl w-2/3 pb-10 max-md:text-5xl max-md:w-full">
            Founded in 2017 above a noodle shop in Hackney.
          </h1>
          <div className="flex flex-col gap-5 w-2/3 border-b-2 border-carbon pb-10 max-md:w-full">
            <p className="text-xl">
              Etienne and Saoirse met working in the basement of a much larger
              consultancy, designing decks neither of them ever wanted to look
              at again. They left in the same week, took a six-month brief from
              a small art foundation in Porto, and never quite stopped.
            </p>
            <p className="text-xl">
              The studio grew slowly — one designer a year, on average. We
              opened a second room in Lisbon in 2022, mostly because we like
              Lisbon. The team is now nine people, plus a Bedlington terrier
              named Halftone.
            </p>
            <p className="text-xl">
              We take on roughly twelve projects a year. We have refused more
              than that twice over, and we hope to keep doing so. The work gets
              better when there's less of it.
            </p>
          </div>
          <div className="flex flex-row w-2/3 pt-10 text-xl max-md:w-full max-md:flex-col max-md:gap-5">
            <div>
              <h1 className="text-gray-500">Mission</h1>
              <p>
                To make objects of design that justify the materials they
                consume.
              </p>
            </div>
            <div>
              <h1 className="text-gray-500">Vision</h1>
              <p>
                A culture in which careful design is the default — and obvious
                when it isn't.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShortHistory;
