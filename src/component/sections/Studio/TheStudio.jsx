import QuoteInfo from "../../QuoteInfo";

function TheStudio() {
  return (
    <div className="flex flex-col items-start justify-between w-full h-full bg-carbon pr-10 pl-10 pt-20 pb-10 ">
      <QuoteInfo  className="text-cream-warm" quote={"02 The Studio"} dot={true} />
      <div className="flex flex-row items-end justify-between w-full h-full bg-carbon border-b-2 border-b-cream-warm pb-10 max-md:flex-col max-md:gap-10 max-md:items-start">
        <h1 className="text-cream-warm text-9xl w-1/3 max-md:w-full max-md:text-5xl">Nine people, <em className="text-accent">one room,</em> two cities.</h1>
        <p className="text-cream-warm text-3xl w-1/3 max-md:w-full max-md:text-xl">
          Margin & Form is a small, opinionated studio. We work in long arcs,
          with very few clients at a time, and we expect to still be talking to
          most of them in five years.
        </p>
      </div>
    </div>
  );
}

export default TheStudio;
