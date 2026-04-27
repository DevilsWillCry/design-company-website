import { carouselBrands } from "../data/content";
import FastMarquee from "../FastMarquee";
import BeingABrief from "../sections/Contact/BeingABrief";
import FormContact from "../sections/Contact/FormContact";

function Contact() {
  return (
    <>
      <BeingABrief />
      <FastMarquee className="bg-cream-warm" array={carouselBrands} />
      <FormContact />
    </>
  );
}

export default Contact;
