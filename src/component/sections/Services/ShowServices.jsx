import CardServices from "../../CardServices"
import { servicesShowUp } from "../../data/content"

function ShowServices() {
  return (
    <div className="w-full h-full pr-10 pl-10 pb-10 pt-10 bg-cream-warm">
        {servicesShowUp.map((item, index) => (
            <CardServices key={index} array={item} length={servicesShowUp.length} className={` ${index % 2 == 0 ? "flex-row-reverse " : ""} `} />
        ))}
    </div>
  )
}

export default ShowServices