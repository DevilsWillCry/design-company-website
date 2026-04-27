import { ArrowTurnUpRightIcon } from "@heroicons/react/24/solid"
import CardItem from "../../CardItem"
import QuoteInfo from "../../QuoteInfo"

function TheTeam() {
  return (
    <div className="w-full h-full bg-cream-warm pl-10 pr-10 pb-10 pt-20 flex flex-col justify-between gap-10">
        <QuoteInfo
            className="text-black"
            quote={"03 THE TEAM"}
            dot={true}
        />
        <h1 className="text-8xl w-1/3 max-md:w-full max-md:text-5xl">
            Three designers, <em className="text-accent">plus Halftone.</em>
        </h1>
        <div className="grid grid-cols-3 gap-1 max-md:grid-cols-1">
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"01"}
                title={"Etienne Roux"}
                description={"Co-founder, Creative Director"}
                bgColor={"bg-clay"}
                subtitle={"PORTRAIT_04.tif"}
                icon={ArrowTurnUpRightIcon}
            />
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"02"}
                title={"Saoirse Brennan"}
                description={"Co-founder, Strategy"}
                bgColor={"bg-forest"}
                subtitle={"PORTRAIT_05.tif"}
                icon={ArrowTurnUpRightIcon}
            />
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"03"}
                title={"Miguel Angel"}
                description={"Senior Designer"}
                bgColor={"bg-accent"}
                subtitle={"PORTRAIT_08.tif"}
                icon={ArrowTurnUpRightIcon}
            />
        </div>
    </div>
  )
}

export default TheTeam