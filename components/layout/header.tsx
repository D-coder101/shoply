import HeaderActions from "../home/header-actions";
import Logo from "../home/logo";
import PageNavigation from "../home/page-navigation";

import Search from "../home/search";

function Header() {
  return (
    <header className="z-10 px-4 lg:px-8 py-2.5 shadow top-0 sticky bg-white">
      <div className="max-w-7xl mx-auto space-y-2">
        {/*section1 */}
        <div className="flex justify-between items-center">
          <Logo />
          <div className="w-1/2 md:block hidden">
            <Search />
          </div>
          <HeaderActions />
        </div>
        {/*navs */}
        <PageNavigation />
        <div className="md:hidden">
          <Search />
        </div>
      </div>
    </header>
  );
}

export default Header;
