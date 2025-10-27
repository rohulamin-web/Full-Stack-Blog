import { Link } from "react-router";
import Logo from "../ui/Logo";
import MainMenu from "../ui/MainMenu";
import { Button } from "../ui/button";
import { ModeToggle } from "../ui/mode-toggle";
import { SearchBar } from "../ui/searchbar";
import { useMeQuery } from "@/redux/modules/auth/auth.api";

function Header() {

   const {data, isError} = useMeQuery(undefined)
  
    return ( 
       <div className="bg-white relative z-20">
      <nav className="h-16 bg-background border-b">
        <div className="h-full flex items-center justify-between mx-auto px-4 ">
         <Link to="/">
             <Logo />
         </Link>
          {/* Desktop Menu */}
            <MainMenu />
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="hidden sm:inline-flex rounded-full">
                {data && !isError ? 
                  <Link to={"/me"}>Dashboard</Link>
                  : 
                  <Link to={"/login"}>Login</Link>

                }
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