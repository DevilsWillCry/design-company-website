import { ArrowLongRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/solid"
import CardItem from "../../CardItem"
import QuoteInfo from "../../QuoteInfo"
import Button from "../../Button"

function Disciplines() {
  return (
    <section
        id="DISCIPLINES"
        className="w-full h-full flex flex-col items-start justify-center gap-10 bg-carbon text-cream pr-10 pl-10 max-md:h-full pt-10 pb-10"
      >
        <div className=" w-full h-2/5 flex flex-row justify-between items-end-safe max-md:flex-col max-md:items-start gap-5">
          <div className="flex flex-col items-start justify-between">
            <QuoteInfo quote={"02 DISCIPLINES"} dot={true} />
            <h1 className="text-8xl w-3/5 max-md:text-5xl">
              Four practices, <em className="text-accent">one</em> sensibility.
            </h1>
          </div>
          <Button
            className={
              "border-2 border-bone rounded-full text-2xl tracking-widest hover:bg-bone hover:text-black"
            }
            text={"All Services"}
            icon={ArrowLongRightIcon}
          ></Button>
        </div>
        <div className="grid grid-cols-4 w-full h-3/5 items-center gap-1 max-md:grid-cols-1 max-md:grid-rows-4">
          <CardItem
            className="text-black bg-cream-warm"
            index={"01"}
            title={"Brand & Identity"}
            description={
              "Visual systems, naming, voice — the full architecture of recognition."
            }
            subtitle={"WORDMARK.SVG"}
            icon={ArrowUpRightIcon}
            bgColor={"bg-carbon"}
          />
          <CardItem
            className="text-black bg-cream-warm"
            index={"02"}
            title={"Editorial & Print"}
            description={
              "Books, magazines, catalogues, and objects you'd hesitate to recycle."
            }
            subtitle={"SPREAD.TIF"}
            icon={ArrowUpRightIcon}
            bgColor={"bg-clay"}
          />

          <CardItem
            className="text-black bg-cream-warm"
            index={"03"}
            title={"Digital Product"}
            description={
              "Marketing sites, design systems, and interfaces with editorial bones."
            }
            subtitle={"UI.FIG"}
            icon={ArrowUpRightIcon}
            bgColor={"bg-ink-muted"}
          />

          <CardItem
            className="text-black bg-cream-warm"
            index={"04"}
            title={"Motion & Type"}
            description={
              "Custom type, kinetic identities, and the small films that hold them."
            }
            subtitle={"TYPE.NOV"}
            icon={ArrowUpRightIcon}
            bgColor={"bg-accent"}
          />
        </div>
      </section>
  )
}

export default Disciplines