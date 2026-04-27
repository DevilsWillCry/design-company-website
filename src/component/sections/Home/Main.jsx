import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "../../Button";
import QuoteInfo from "../../QuoteInfo";
import BG_VIDEO_SRC from "../../../assets/VIDEOS-SOURCES/MOUNT-BG.mp4";

function Main() {
  return (
    <main
      id="INDEX"
      className="relative w-full  overflow-hidden flex flex-col items-start justify-center pr-10 pl-10 pt-15 pb-10 text-line "
    >
      {/* VIDEO BACKGROUND */}
      <span className="w-57.5 h-57.5 rounded-full absolute bg-black top-[15%] right-[5%] translate-y-1/2 flex flex-col items-center justify-center text-4xl max-md:text-2xl max-md:w-22 max-md:h-22 max-md:top-[25%]">
        <em className="text-accent">est</em> <p>2017</p>{" "}
      </span>

      <video
        src={BG_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-fill -z-10 brightness-[0.7]"
      ></video>

      <div className="w-full h-auto flex flex-row justify-between mt-10 gap-3 ">
        <QuoteInfo quote={"Currently booking — Q3 2026"} dot={true} />
        <QuoteInfo quote={"Volume 09 / Edition 04"} dot={false} />
        <QuoteInfo quote={"London — 17:42 GMT"} dot={false} />
      </div>
      <section
        id="#about"
        className="text-[11rem] w-[90%] h-[80%] text-cream drop-shadow-2xl tracking-wider max-md:text-6xl max-sm:text-7xl"
      >
        <p>
          Design with
          <br />
          <span className=" w-[15%] h-32.5 max-md:h-10 bg-accent rounded-full relative inline-block overflow-hidden">
            {" "}
            <span className="absolute text-xs bg-black brightness-75 bottom-0 ">
              reel.mp4
            </span>
          </span>{" "}
          <em className="text-accent">opinion,</em> <br />
          built for <em className="text-accent">impact.</em>
        </p>
      </section>

      <section className="relative w-full text-3xl flex flex-row items-end justify-start gap-8 max-md:text-base max-md:flex-col max-md:items-start">
        <p className="w-[30%] max-md:w-full">
          We are an independent studio of nine — building brand systems,
          editorial work, and digital products for clients who refuse the
          obvious.
        </p>
        <div className="flex flex-row gap-10">
          <Button
            text={"See selected work"}
            className={
              "bg-black rounded-full text-xl hover:bg-bone hover:text-black"
            }
            icon={ArrowLongRightIcon}
          />
          <Button
            text={"Brief us"}
            className={
              "text-bone border border-bone rounded-full text-xl hover:bg-bone hover:text-black"
            }
          />
        </div>
        <QuoteInfo
          className="absolute bottom-0 right-0 max-md:-bottom-10"
          quote={`↓ Scroll & Read six chapters`}
          dot={false}
        />
      </section>
    </main>
  )
}

export default Main