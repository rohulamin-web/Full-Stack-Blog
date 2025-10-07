import { Link } from "react-router";
import Logo from "../ui/Logo";
import MainMenu from "../ui/MainMenu";
import { Button } from "../ui/button";
import { ModeToggle } from "../ui/mode-toggle";
import { SearchBar } from "../ui/searchbar";

function Header() {
    return ( 
       <div className="bg-white relative z-20">
      <nav className="absolute top-6 inset-x-4 h-16 bg-background border dark:border-slate-700/70 max-w-(--breakpoint-xl) mx-auto rounded-full mb-7">
        <div className="h-full flex items-center justify-between mx-auto px-4 ">
         <Link to="/">
             <Logo />
         </Link>
          {/* Desktop Menu */}
            <MainMenu />
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="hidden sm:inline-flex rounded-full"
            >
              <Link to="/login">
                 Login
              </Link>
            </Button>
            <SearchBar />
            <ModeToggle/>
        
          </div>
        </div>
      </nav>
    </div>

     );
}

export default Header;