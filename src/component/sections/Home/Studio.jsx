import QuoteInfo from "../../QuoteInfo";
import STUDIO_VIDEO_SRC from "../../../assets/VIDEOS-SOURCES/The_Studio_Video.mp4";

function Studio({ array }) {


  return (
    <section
        id="THE-STUDIO"
        className="w-full h-full bg-cream flex flex-row items-center justify-between pl-10 pr-10 pt-28 pb-28 gap-10 max-md:flex-col-reverse"
      >
        <div className="w-2/5 h-180 flex flex-col justify-center items-start p-2 max-md:w-full max-md:h-100">
          <QuoteInfo
            quote={"01 THE STUDIO"}
            dot={true}
            className={"text-black"}
          />
          <video
            src={STUDIO_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
          ></video>
        </div>

        <div className="flex flex-col w-3/5 h-full items-start justify-self-start max-md:w-full">
          <h1 className="text-8xl w-3/4 pb-5 max-md:text-5xl max-md:w-full">
            A studio that treats <em className="text-accent">craft</em> as the
            strategy, not the surface.
          </h1>
          <div className="flex flex-row w-full pt-15 pb-15 text-2xl border-t-2 border-t-accent gap-5 max-md:flex-col">
            <p className="w-1/2 max-md:w-full">
              Margin & Form was founded on a stubborn belief — that the object
              on the page, in the hand, on the screen, is what people remember.
              Not the deck. Not the strategy doc.
            </p>
            <p className="w-1/2 max-md:w-full">
              We work in tight teams of three to five, in long arcs of six to
              eighteen months, alongside founders, curators, and the occasional
              benevolent dictator.
            </p>
          </div>
          <div className="w-full flex flex-rowitems-start  justify-between gap-5 p-2 pt-10 border-t-2 border-t-accent tracking-widest max-md:grid max-md:grid-cols-2 max-md:grid-rows-2">
            {array.map((item, i) => {
              const [key, value] = Object.entries(item)[0];
              return (
                <div key={i}>
                  <h1 className="text-5xl max-md:text-2xl">{key}</h1>
                  <p className="text-xs">{value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
  )
}

export default Studio