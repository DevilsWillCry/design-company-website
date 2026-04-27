import CardItem from "../../CardItem";
import QuoteInfo from "../../QuoteInfo";

function CapabilitiesIndex() {
  return (
    <div className="relative w-full h-full pl-10 pr-10 pb-10 pt-20 bg-carbon  flex flex-col gap-10">
      <span className="absolute top-1/3 right-30 bg-accent w-50 h-50 rounded-full blur-xl z-0"></span>
      <QuoteInfo
        className="text-cream-warm"
        quote={"01 /Capabilities Index"}
        dot={true}
      />
      <div className="flex flex-row items-end justify-between text-cream-warm gap-3 max-md:flex-col max-md:items-start z-1 drop-shadow-2xl">
        <h1 className="w-1/2 text-[12rem] max-md:text-7xl max-md:w-full">
          What we <em className="text-accent">do, exactly</em>
        </h1>
        <p className="w-1/3 text-3xl max-md:w-full max-md:text-base">
          Four overlapping disciplines run through every project. Most
          engagements pull from two or three of them at once — and that's by
          design.
        </p>
      </div>
      <div className="w-full grid grid-cols-4 gap-1 max-md:grid-cols-1">
        <CardItem
          className="bg-cream-warm"
          index={"01"}
          title={"LISTEN"}
          description={
            "Two weeks of slow conversation. We are suspicious of briefs that arrive fully formeroadmap, and prioritize your goals."
          }
        />
        <CardItem
          className="bg-cream-warm"
          index={"02"}
          title={"FRAME"}
          description={
            "We argue out the strategic frame in writing — about ten pages, no slides."
          }
        />
        <CardItem
          className="bg-cream-warm"
          index={"03"}
          title={"MAKE"}
          description={
            "Tight design loops, weekly. Three to five named designers, the same ones, throughout."
          }
        />
        <CardItem
          className="bg-cream-warm"
          index={"04"}
          title={"SHIP"}
          description={
            "We supervise launch, print, or production. Then we stay another quarter, on call."
          }
        />
      </div>
    </div>
  );
}

export default CapabilitiesIndex;
