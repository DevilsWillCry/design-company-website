import { useState } from "react";
import QuoteInfo from "../../QuoteInfo";
import Modal from "../../Modal";
import { worksDone } from "../../data/content";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "../../Button";

function Archive() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="relative bg-carbon w-full h-full pl-10 pr-10 pt-20 pb-10 flex flex-col items-start justify-between">
      <QuoteInfo
        className="text-cream-warm"
        quote={"03 / The Archive — 2017–2026"}
        dot={true}
      />
      <span className="absolute top-50 right-70 w-15 h-15 bg-amber-300 blur-lg rounded-full z-1"></span>
      <span className="absolute top-15 right-10 bg-accent w-60 h-60 rounded-full blur-xl z-0 max-md:top-55"></span>
      <div className="w-full text-cream-warm flex flex-col items-start justify-start gap-10 z-2">
        <h1 className="text-9xl w-2/3 max-md:text-5xl max-md:w-full">
          Sixty-four <em className="text-accent">objects.</em>
        </h1>
        <p className="text-2xl w-1/3 max-md:w-full max-md:text-xl">
          A selection from nine years of work — books, brands, interfaces, and
          one or two things we still can't quite categorise. Most of it shipped.
          The rest is in the freezer.
        </p>
        <div className="grid grid-cols-2 w-full gap-5 max-md:grid-cols-1 max-md:gap-5">
          {worksDone.map((work) => (
            <div
              key={work.id}
              className="flex flex-col items-start justify-center gap-5"
            >
              <span
                className={`relative w-full h-150 rounded-3xl ${work.bgColor} max-md:h-80`}
              >
                <sub className="absolute bottom-5 left-2 bg-[rgba(16,15,15,0.7)] p-3">
                  {work.sub}
                </sub>
              </span>
              <div className="flex flex-row  items-center justify-between w-full max-md:flex-col max-md:items-start max-md:gap-3">
                <div>
                  <span>{work.id}</span>
                  <h2 className="text-5xl max-md:text-3xl">{work.title}</h2>
                </div>
                <Button
                  className="border-2 border-bone text-cream-warm rounded-full text-2xl tracking-widest hover:bg-bone hover:text-black"
                  text={"Read more"}
                  icon={ArrowLongRightIcon}
                  onClick={() => setOpenId(work.id)}
                />
              </div>
              <Modal
                className="bg-cream-warm text-black w-[60%] max-md:w-full"
                isOpen={openId === work.id}
                onClose={() => setOpenId(null)}
              >
                <div className="w-full h-full flex flex-row gap-10 max-md:flex-col-reverse">
                  <span
                    className={`relative w-full h-120 rounded-3xl ${work.bgColor} max-md:h-50`}
                  >
                    <sub className="absolute bottom-5 left-2 bg-[rgba(16,15,15,0.7)] p-3 text-cream-warm">
                      {work.sub}
                    </sub>
                  </span>
                  <div className="flex flex-col gap-3">
                    <span className="text-accent text-xl">{work.id}</span>
                    <h1 className="text-6xl max-md:text-4xl">{work.title}</h1>
                    <p className="text-xl w-2/3 border-b-2 border-b-accent pb-5 max-md:w-full max-md:text-base ">{work.description}</p>
                    <ul className="grid grid-cols-2 text-lg gap-5 pt-5 w-2/3 max-md:w-full max-md:flex-col">
                      {work.items.map((item) => (
                        <li>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Modal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Archive;
