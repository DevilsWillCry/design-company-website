import { ArrowLongRightIcon } from "@heroicons/react/24/solid"
import CardItem from "../../CardItem"
import Button from "../../Button"
import QuoteInfo from "../../QuoteInfo"

function SelectedWork() {
  return (
    <section
        id="SELECTED-WORK"
        className="w-full h-full bg-cream-warm pr-10 pl-10 pt-10 pb-10"
      >
        <div className="w-full h-1/5 flex flex-row items-end justify-between max-md:flex-col max-md:items-start gap-5">
          <div className="w-1/2 max-md:w-full">
            <QuoteInfo quote={"03 SELECTED WORK"} dot={true} />
            <h1 className="text-8xl max-md:text-5xl">
              Recently <em className="text-accent">out the door</em>
            </h1>
          </div>
          <Button
            className={
              "border-2 border-ink rounded-full text-2xl tracking-widest hover:bg-bone hover:text-black"
            }
            text={"All Work"}
            icon={ArrowLongRightIcon}
          ></Button>
        </div>
        <div className="grid grid-cols-2 w-full items-center gap-2 pb-10 pt-10 max-md:grid-cols-1">
          <CardItem
            className="text-black bg-cream-warm col-span-3 max-md:col-span-1"
            title={"HERON PRESS"}
            description={
              "A 60-year-old academic publisher, reset for a younger reading list."
            }
            subtitle={"COVER-01 . JPG"}
            bgColor={"bg-clay"}
          />

          <CardItem
            className="text-black bg-cream-warm"
            title={"THE QUIET WING"}
            description={
              "Annual report for a contemporary art foundation in Porto."
            }
            subtitle={"VOL-IV . INDO"}
            bgColor={"bg-forest-deep"}
          />

          <CardItem
            className="text-black bg-cream-warm"
            title={"FOLIO & CO"}
            description={
              "A reading platform with the manners of a printed weekly."
            }
            subtitle={"FOLIO . APP"}
            bgColor={"bg-indigo"}
          />

          <CardItem
            className="text-black bg-cream-warm col-span-2 max-md:col-span-1"

            title={"APERTURE LAB"}
            description={
              "A custom display family in eight optical sizes."
            }
            subtitle={"APERTURE . OTF"}
            bgColor={"bg-accent"}
          />
        </div>
      </section>
  )
}

export default SelectedWork