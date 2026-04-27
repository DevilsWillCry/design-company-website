import QuoteInfo from "../../QuoteInfo"


function WordFromClients() {
  return (
      <section id="WORD-FROM-CLIENTS" className="w-full h-full flex flex-col items-start justify-center  bg-carbon pr-10 pl-10 pt-10 pb-10 gap-10">
        <QuoteInfo className="text-cream-warm" quote={"04 WORD FROM CLIENTS"} dot={true} />
        <div className="text-cream-warm flex flex-col items-start justify-center gap-10">
          <h1 className="w-2/3 text-7xl max-md:text-4xl max-md:w-full border-b-2 border-accent pb-10">
            "They redrew the studio's sense of itself. We came in with a logo problem and left with a <em className="text-accent">language</em>.The kind that survives a rebrand by an intern in 2031."
          </h1>
          <div className="flex flex-row items-center gap-5 ">
            <span className="w-15 h-15 rounded-full bg-clay inline-block"></span>
            <div className="flex flex-col gap-1">
            <h2 className="text-xl">Imogen Vasary</h2>
            <p className="text-lg text-line">Director — The Quiet Wing, Porto</p>
            </div>
          </div>
           
        </div>

      </section>    
  )
}

export default WordFromClients