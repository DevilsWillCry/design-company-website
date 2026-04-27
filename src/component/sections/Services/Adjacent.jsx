import CardItem from "../../CardItem"
import QuoteInfo from "../../QuoteInfo"


function Adjacent() {
  return (
    <div className="w-full h-full pl-10 pr-10 pb-10 pt-10 bg-cream-warm gap-10 flex flex-col">
        <QuoteInfo  className="text-black" quote={"05 /Adjacent"} dot={true}/>
        <h1 className="text-8xl w-2/4 max-md:text-5xl max-md:w-full">
            Smaller engagements, <em className="text-accent">by request.</em> 
        </h1>
        <div className="grid grid-cols-3 gap-2 max-md:grid-cols-1">
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"TW0-WEEKS"}
                title={"Design Audit"}
                description={"A short, written critique of an existing brand or product. £6k flat."}
            />
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"ONE-DAY"}
                title={"Studio Day"}
                description={"A short, written critique of an existing brand or product. £6k flat."}
            />
            <CardItem
                className="bg-carbon text-cream-warm hover:bg-cream-warm hover:text-black"
                index={"ONGOING"}
                title={"Type Licensing"}
                description={"Selected typefaces from the studio library, available for client work."}
            />
          
        </div>
    </div>
  )
}

export default Adjacent