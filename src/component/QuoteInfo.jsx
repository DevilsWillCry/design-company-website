
function QuoteInfo({quote, dot, className}) {
  return (
    <div className={`${className} flex flex-row items-center gap-2 text-xl drop-shadow-2xl max-md:text-base tracking-widest`}>
        <span className={`rounded-full w-2 h-2 bg-accent ${dot ? "block" : "hidden"}`}/>
        <div>{quote}</div>
    </div>
  )
}

export default QuoteInfo