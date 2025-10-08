import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ModeToggle } from "./mode-toggle";

const Navbar = () => {
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // jika scroll ke bawah dan sudah lewat 80px → sembunyikan navbar
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true);
      } else {
        // jika scroll ke atas → tampilkan lagi navbar
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 z-50 w-full transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <ul
        className={`lg:hidden right-18 top-30 z-50 px-3 py-2 rounded-md flex flex-col gap-2 border-2 border-primary transform transition-all duration-500 ease-out origin-top text-foreground bg-background  ${
          active
            ? "absolute  translate-y-0 scale-y-100"
            : "absolute  -translate-y-5 scale-y-0 pointer-events-none"
        }`}
      >
        <li className="font-semibold hover:text-primary transition">
          <Link to="/">About</Link>
        </li>
        <li className="font-semibold hover:text-primary transition">
          <Link to="/members">Members</Link>
        </li>
        <li className="font-semibold hover:text-primary transition">
          <Link to="/">Projects</Link>
        </li>
        <li className="font-semibold hover:text-primary transition">
          <Link to="/">Gallery</Link>
        </li>
      </ul>

      <div className="flex justify-between mt-7 mx-15 lg:mx-40 bg-background/35 border border-zinc-300 px-10 py-5 rounded-[100px] items-center shadow-md backdrop-blur-md ">
        <div>
          <Link to="/">
            <img
              src="assets/PAKET D_LOGO (1) 1.svg"
              alt="Logo"
              className="w-[100px]"
            />
          </Link>
        </div>
        <div className="flex items-center gap-5">
          <ul className="lg:flex gap-10 mx-5 hidden">
            <li className="font-semibold hover:text-primary transition">
              <Link to="/">About</Link>
            </li>
            <li className="font-semibold hover:text-primary transition">
              <Link to="/members">Members</Link>
            </li>
            <li className="font-semibold hover:text-primary transition">
              <Link to="/">Projects</Link>
            </li>
            <li className="font-semibold hover:text-primary transition">
              <Link to="/">Gallery</Link>
            </li>
          </ul>
          <div>
            <ModeToggle />
          </div>
          <div>
            <button
              onClick={() => setActive(!active)}
              className={`lg:hidden group flex justify-center items-center w-[45px] h-[45px] rounded-lg border border-zinc-300  backdrop-blur-[15px] shadow-md  transition-transform duration-400 ${
                active ? "-rotate-90 bg-white" : "bg-primary"
              }`}
            >
              <div className="flex flex-col justify-between items-end w-8 h-8 p-1 transition-all duration-400">
                <span
                  className={`block  h-1 rounded-sm  shadow-[0_0.5px_2px_0_rgba(0,0,0,0.2)] transition-all duration-400 ${
                    active
                      ? "w-1 -translate-x-[10px] bg-primary"
                      : "bg-white w-full"
                  }`}
                ></span>
                <span
                  className={`block  h-1 rounded-sm  shadow-[0_0.5px_2px_0_rgba(0,0,0,0.2)] transition-all duration-400 ${
                    active
                      ? "w-1 -translate-x-[10px] bg-primary"
                      : "bg-white w-3/4"
                  }`}
                ></span>
                <span
                  className={`block  h-1 rounded-sm  shadow-[0_0.5px_2px_0_rgba(0,0,0,0.2)] transition-all duration-400 ${
                    active
                      ? "w-1 -translate-x-[10px] bg-primary"
                      : "bg-white w-1/2"
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
