import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Button from "./Button";

function CardServices({ className, length, array }) {
  console.log();
  return (
    <div
      className={`w-full flex items-start justify-start gap-5 p-3s ${className} max-md:flex-col-reverse`}
    >
      <span className={`relative w-2/4 h-150 ${array.bgColor} shadow-2xl max-md:w-full max-md:h-80`}>
      <sub className="absolute bottom-3 left-3 bg-[rgba(16,15,15,0.7)] text-cream-warm p-3">{array.sub}</sub>
      </span>
      <div className="w-3/4 h-ful flex flex-col gap-1 max-md:w-full">
        <div className="w-1/2 h-full flex flex-row gap-5 items-end justify-start pt-10 max-md:w-full">
          <span className="text-7xl text-accent">{array.id}</span>
          {length && (
            <span className="text-base text-gray-500">
              SERVICE {array.id} OF {length}{" "}
            </span>
          )}
        </div>
        <h1 className="text-8xl max-md:text-5xl">{array.title}</h1>
        <p className="text-2xl w-1/2 border-b-2 border-b-accent pb-5 max-md:w-full max-md:text-xl">{array.description}</p>
        <div className="flex flex-col gap-3 pt-5 w-1/2 max-md:w-full">
          <h1 className="text-lg text-gray-500">What's inside</h1>
          <ul className="grid grid-cols-2  text-xl gap-1 w-full pb-10 max-md:grid-cols-1">
            {array.items.map((item, index) => (
              <li key={index} className="flex- flex-col w-full"><span className="text-accent font-extrabold">—</span> {item}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-row items-center justify-between w-1/2 max-md:w-full max-md:flex-col max-md:gap-5">
            <p className="text-3xl">FROM <span>${array.price}</span></p>
            <Button
              className="border-2 border-black rounded-full text-black hover:bg-black hover:text-cream-warm"
              text="BRIEF UF ON THIS"
              icon={ArrowLongRightIcon}
            />
        </div>
      </div>
    </div>
  );
}

export default CardServices;
