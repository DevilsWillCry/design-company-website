import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "../../Button";
import QuoteInfo from "../../QuoteInfo";

function NextProject() {
  return (
    <section
      id="NEXT-PROJECT"
      className="relative w-full h-full bg-cream-warm pr-10 pl-10 pt-10 pb-10 flex flex-col items-start justify-center gap-5"
    >
      <QuoteInfo quote={"05 NEXT PROJECT"} dot={true} />
      <div className="bg-red-300">
        <span className="absolute bottom-1/5 right-1/4 w-60 h-60 rounded-full blur-xl bg-accent shadow-2xl max-md:hidden"></span>
        <span className="absolute top-1/5 left-10 w-60 h-60 rounded-full blur-xl bg-accent shadow-2xl max-md:w-30 max-md:h-30"></span>
      </div>
      <div className="w-1/2 max-md:w-full z-10 drop-shadow-2xl">
        <h1 className="text-[10rem] max-md:text-6xl max-md:w-full ">
          Got a project worth <em className="text-accent">making well?</em>
        </h1>
      </div>
      <div className="w-full flex flex-row gap-5 items-center justify-items-start max-md:flex-col max-md:items-start">
        <Button
          className={
            "bg-accent text-cream-warm rounded-full text-2xl tracking-widest hover:bg-bone hover:text-black"
          }
          text={"START A BRIEF"}
          icon={ArrowLongRightIcon}
        />
        <p className="text-xl max-md:text-base">
          OR{" "}
          <em className="text-accent font-extrabold">
            CALL US NOW +1 (123) 456-7890
          </em>
        </p>
      </div>
    </section>
  );
}

export default NextProject;
