import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "./Button";

function Footer() {
  return (
    <div className="text-cream-warm w-full h-full bg-carbon pr-10 pl-10 pt-10 pb-10">
      <div className="w-3/4 text-[14rem] font-extrabold max-md:text-7xl ">
        <h1>
          Let's  make it <em className="text-accent">matter.</em>
        </h1>
      </div>
      <div className="flex flex-row items-start justify-between pb-10 max-md:flex-col gap-5">
        <div className="w-2/5 flex flex-col items-start justify-startS gap-5 max-md:w-full">
          <p className="text-2xl max-md:text-base">
            Margin & Form is an independent design studio building brands,
            books, and digital experiences with editorial precision.
          </p>
          <Button className="bg-accent rounded-full text-cream-warm hover:bg-cream-warm hover:text-black" text="LET'S WORK TOGETHER" icon={ArrowLongRightIcon} />
        </div>

        <div className=" flex flex-row gap-10 max-md:flex-col max-md:text-xs ">
            <div className="flex flex-col itesm-center gap-3 max-md:grid">
            <h1 className="text-line">OUR LINKS</h1>
            <ul className="flex flex-col gap-1">
                <li><a href="">HOME</a></li>
                <li><a href="">SERVICES</a></li>
                <li><a href="">STUDIO</a></li>
                <li><a href="">WORK</a></li>
                <li><a href="">CONTACT</a></li>
            </ul>
            </div>

            <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3">
                <h1 className="text-line">CONTACT</h1>
                <ul className="flex flex-col gap-1">
                <li><a href="">+1 (123) 456-7890</a> </li>
                <li><a href="">miguel.delta21@gmail.com</a></li>
                <li><a href="">miguel.menaca00@gmail.com</a></li>
                </ul>
            </div>
            <div>
                <h1 className="text-line">VISIT</h1>
                <p>123 Main Street, Anytown, USA</p>
            </div>
            </div>

            <div className="flex flex-col gap-3">
            <h1 className="text-line">INDEX</h1>
            <ul className="flex flex-col gap-1">
                <li>
                <a href="#INDEX">HOME</a>
                </li>
                <li>
                <a href="#THE-STUDIO">THE STUDIO</a>
                </li>
                <li>
                <a href="#DISCIPLINES">DISCIPLINES</a>
                </li>
                <li>
                <a href="#SELECTED-WORK">SELECTED WORK</a>
                </li>
                <li>
                <a href="#WORD-FROM-CLIENTS">WORD FROM CLIENTS</a>
                </li>
                <li>
                <a href="#NEXT-PROJECT">NEXT PROJECT</a>
                </li>
            </ul>
            </div>

        </div>
      </div>

      <div className="w-full h-full flex flex-row items-center-safe justify-between border-t-2 border-bone pt-10 max-md:flex-col max-md:gap-3">
        <p className="text-xl max-md:text-xs">© 2026 Margin & Form Ltd. — Est. 2017</p>
        <div className="relative flex flex-row items-center justify-center gap-5">
            <span className="w-10 h-10 border border-bone rounded-full flex items-center justify-center hover:bg-accent transition-all duration-300 ease-in-out">IG</span>
            <span className="w-10 h-10 border border-bone rounded-full flex items-center justify-center hover:bg-accent transition-all duration-300 ease-in-out">BE</span>
            <span className="w-10 h-10 border border-bone rounded-full flex items-center justify-center hover:bg-accent transition-all duration-300 ease-in-out">DR</span>
            <span className="w-10 h-10 border border-bone rounded-full flex items-center justify-center hover:bg-accent transition-all duration-300 ease-in-out">LI</span>
        </div>
        <p className="text-xl max-md:text-xs">London / Lisbon / Remote</p>
      </div>
    </div>
  );
}

export default Footer;
