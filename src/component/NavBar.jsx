import { StarIcon, Bars2Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router"
import { useEffect, useState } from "react";
import Button from "./Button";
import LOGO from "../assets/MG-LOGOS/black_on_trans.png";
import NavItems from "./NavItems";

function NavBar() {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setShowMenu((prev) => !prev);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 flex justify-between items-center font-serif tracking-widest pr-10 pl-10 transition-all duration-300
      ${
        isScrolled
          ? "bg-[rgba(9,9,9,0.9)] shadow-2xl py-4"
          : "bg-transparent py-3"
      }`}
    >
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <Link to="/">
          <div className="w-12 h-12 bg-accent rounded-bl-xl rounded-tr-xl shadow-2xl">
            <img
              src={LOGO}
              alt="logo"
              className="w-full h-full object-contain"
            />
          </div>
        </Link>

        <h1 className="hidden md:block text-bone">
          Margin
          <strong className="text-accent">
            <em> & </em>
          </strong>
          Form
        </h1>
      </div>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center gap-6 text-xl">
        <NavItems />
      </div>

      {/* CTA */}
      <div className="hidden md:flex">
        <Button
          className="bg-accent rounded-full text-cream hover:bg-bone hover:text-black [&>*:nth-child(2)]:animate-pulse"
          text="START A PROJECT"
          icon={StarIcon}
        />
      </div>

      {/* MOBILE */}
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu}>
          {showMenu ? (
            <XMarkIcon className="w-8 h-8 text-bone" />
          ) : (
            <Bars2Icon className="w-8 h-8 text-bone" />
          )}
        </button>

        {/* OVERLAY MENU */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-carbon flex flex-col items-center justify-center gap-8 transition-all duration-300 text-xl
          ${
            showMenu
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-10 pointer-events-none"
          }`}
        >
          <NavItems onClick={toggleMenu} />

          <Button
            className="bg-accent rounded-full text-cream hover:bg-bone hover:text-black"
            text="START A PROJECT"
            icon={StarIcon}
          />
        </div>
      </div>
    </nav>
  );
}

export default NavBar;