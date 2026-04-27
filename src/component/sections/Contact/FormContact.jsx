import { useState } from "react";
import Button from "../../Button";
import QuoteInfo from "../../QuoteInfo";
import { optionsForm } from "../../data/content";
import { PlusIcon, CheckIcon } from "@heroicons/react/24/solid";

function FormContact() {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState(null);

  const handleSelect = (index) => {
    setSelectedOptions(
      (prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index) // quitar
          : [...prev, index], // añadir
    );
  };
  return (
    <div className="relative bg-cream-warm w-full h-full pl-10 pr-10 pt-20 pb-10 flex flex-row items-start justify-between max-md:flex-col">
      <form action="" className="w-1/2 pt-10 max-md:w-full">
        <QuoteInfo
          className="text-carbon pb-5"
          quote={"Section 01 / 03 — About you"}
          dot={false}
        />
        <div className="flex flex-row items-start justify-between w-full h-fullmax-md:flex-col max-md:gap-10 max-md:items-start">
          <div className="flex flex-col items-start justify-start gap-5 w-full max-md:w-full">
            <div className="flex flex-col items-start justify-start gap-2 w-full">
              <label htmlFor="name" className="text-lg tracking-widests">
                Your Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                placeholder="Imogen Vasary"
                className=" text-carbon border-b-2 border-carbon w-full text-3xl focus:outline-none"
              />
            </div>

            <div className="flex flex-col items-start justify-start gap-2 w-full">
              <label htmlFor="email" className="text-lg tracking-widests">
                Email <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="Imogen@example.com"
                className=" text-carbon border-b-2 border-carbon w-full text-3xl focus:outline-none"
              />
            </div>

            <div className="flex flex-col items-start justify-start gap-2 w-full">
              <label htmlFor="company" className="text-lg tracking-widests">
                Company / Organisation
              </label>
              <input
                type="text"
                name="company"
                id="company"
                placeholder="Optional"
                className=" text-carbon border-b-2 border-carbon w-full text-3xl focus:outline-none"
              />
            </div>
            <QuoteInfo
              className="text-carbon pb-5 pt-10"
              quote={"Section 02 / 03 — The shape of it"}
              dot={false}
            />
            <h1 className="text-xl">What are you building?</h1>
            <div className="w-full grid grid-cols-4 gap-3 max-md:grid-cols-2">
              {optionsForm.map((item, index) => (
                <Button
                  key={index}
                  className={`${selectedOptions.includes(index) ? "bg-black text-cream-warm" : ""} text-xs border-2  border-carbon text-carbon rounded-full tracking-widest w-full max-md:h-10`}
                  text={item}
                  icon={selectedOptions.includes(index) ? CheckIcon : PlusIcon}
                  onClick={() => handleSelect(index)}
                />
              ))}
            </div>

            <h1 className="text-xl">Approximate budget? </h1>
            <div className="grid grid-cols-3 gap-3 w-full max-md:grid-cols-2">
              <Button
                className={`w-full  text-xs border-2 border-carbon text-carbon rounded-lg tracking-widest  ${selectedBudget === 1 ? "bg-accent text-cream-warm" : ""}`}
                text={"< $25K"}
                icon={selectedBudget === 1 ? CheckIcon : PlusIcon}
                onClick={() => setSelectedBudget(1)}
              />
              <Button
                className={` text-xs border-2 border-carbon text-carbon rounded-lg tracking-widest w-full ${selectedBudget === 2 ? "bg-accent text-cream-warm" : ""}`}
                text={"$25K-60k"}
                icon={selectedBudget === 2 ? CheckIcon : PlusIcon}
                onClick={() => setSelectedBudget(2)}
              />
              <Button
                className={` text-xs border-2 border-carbon text-carbon rounded-lg tracking-widest w-full ${selectedBudget === 3 ? "bg-accent text-cream-warm" : ""}`}
                text={"$60K-150k"}
                icon={selectedBudget === 3 ? CheckIcon : PlusIcon}
                onClick={() => setSelectedBudget(3)}
              />
              <Button
                className={` text-xs border-2 border-carbon text-carbon rounded-lg tracking-widest w-full ${selectedBudget === 4 ? "bg-accent text-cream-warm" : ""}`}
                text={" $150K+"}
                icon={selectedBudget === 4 ? CheckIcon : PlusIcon}
                onClick={() => setSelectedBudget(4)}
              />
            </div>
            <div className="flex flex-col items-start justify-start gap-2 w-full">
              <QuoteInfo
                className="text-carbon pb-5 pt-10"
                quote={"Section 03 / 03 — The story"}
                dot={false}
              />
              <div className="flex flex-col items-start justify-start gap-2 w-full">
                <label htmlFor="textarea" className="text-lg tracking-widests">
                  Tell us about the project{" "}
                  <span className="text-accent">*</span>
                </label>
                <textarea
                  name="textarea"
                  id="textarea"
                  placeholder="What's the work? Who's it for? What's at stake? You can ramble — we'd rather have too much than too little."
                  required
                  className=" text-carbon border-b-2 border-carbon w-full text-3xl focus:outline-none h-50"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </form>
      <div className="w-1/3 h-full bg-carbon text-cream-warm flex flex-col items-start justify-start gap-10 p-5 text-xl tracking-widest max-md:w-full">
        <h1 className="text-accent text-3xl">Find us</h1>
        <div className="flex flex-col items-start justify-start gap-5 h-full w-full border-b-2 border-bone">
          <h1 className="text-accent">London</h1>
          <p>14 Redchurch Street E2 7DP, UK</p>
          <span>+44 (0)20 7946 0184</span>
        </div>
        <div className="flex flex-col items-start justify-start gap-5 h-full w-full border-b-2 border-bone">
          <h1 className="text-accent">Lisbon</h1>
          <p>1Rua das Janelas Verdes 32 1200-690 Lisboa</p>
          <span>+351 21 396 0184</span>
        </div>
        <div className="flex flex-col items-start justify-start gap-5 h-full w-full border-b-2 border-bone">
          <h1>General</h1>
          <p>hello@marginandform.co</p>
        </div>
      </div>
      
    </div>
  );
}

export default FormContact;
