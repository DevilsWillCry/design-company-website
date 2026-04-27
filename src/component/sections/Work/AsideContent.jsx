import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "../../Button";


function AsideContent() {
  return (
    <div className="relative bg-carbon w-full h-full pl-10 pr-10 pt-20 pb-10 flex flex-row items-end justify-between max-md:flex-col max-md:items-start max-md:gap-10">
        <h1 className="text-8xl w-1/3 text-cream-warm max-md:text-6xl">See something <em className="text-accent">adjacent</em> to your problem?</h1>
        <Button
          className={
            "border-2 border-bone text-cream-warm rounded-full text-2xl tracking-widest hover:bg-bone hover:text-black"
          }
          text={"TELL US AB0UT IT"}
          icon={ArrowLongRightIcon}
        />
    </div>
  );
}

export default AsideContent;
