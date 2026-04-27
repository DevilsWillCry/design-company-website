import QuoteInfo from "../../QuoteInfo";

function BeingABrief() {
  return (
    <div className="relative bg-carbon w-full h-full pl-10 pr-10 pt-20 pb-10 flex flex-col items-start justify-between">
      <QuoteInfo
        className="text-cream-warm"
        quote={"04 / BEGING A BRIEF"}
        dot={true}
      />
      <span className="absolute top-50 right-70 w-15 h-15 bg-amber-300 blur-lg rounded-full z-1"></span>
      <span><span className="absolute top-15 right-10 bg-accent w-60 h-60 rounded-full blur-xl z-0 max-md:top-55"></span></span>
      <div className="w-full text-cream-warm flex flex-col items-start justify-start gap-10 z-2 border-b-2  border-bone pb-10">
        <h1 className="text-[11rem] w-1/3 max-md:text-6xl">Tell us <em className="text-accent">everything.</em></h1>
        <p className="text-4xl w-1/3 max-md:w-full max-md:text-xl">
          We read every brief, in full, ourselves. The more context you can give
          us — even the messy parts — the better the first reply.
        </p>
      </div>
    </div>
  );
}

export default BeingABrief;
