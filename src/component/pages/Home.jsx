import Disciplines from "../sections/Home/Disciplines";
import FastMarquee from "../FastMarquee";
import Main from "../sections/Home/Main";
import NextProject from "../sections/Home/NextProject";
import SelectedWork from "../sections/Home/SelectedWork";
import Studio from "../sections/Home/Studio";
import WordFromClients from "../sections/Home/WordFromClients";
import {carouselBrands, studioStats } from "../data/content"

function Home() {

  return (
    <div className="w-full h-full font-serif">
      <Main />

      <FastMarquee
        className="bg-cream p-3 text-indigo"
        array={carouselBrands}
      />

      <Studio array={studioStats} />

      <Disciplines />

      <SelectedWork />

      <WordFromClients />

      <NextProject />
    </div>
  );
}

export default Home;
