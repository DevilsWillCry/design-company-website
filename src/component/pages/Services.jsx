import FastMarquee from "../FastMarquee"
import Adjacent from "../sections/Services/Adjacent"
import CapabilitiesIndex from "../sections/Services/CapabilitiesIndex"
import ShowServices from "../sections/Services/ShowServices"
import { carouselBrands } from "../data/content"


function Services() {
  return (
    <>
      <CapabilitiesIndex/>
      <ShowServices/>
      <Adjacent/>
      <FastMarquee className="bg-cream-warm" array={carouselBrands}/>
    </>
  )
}

export default Services