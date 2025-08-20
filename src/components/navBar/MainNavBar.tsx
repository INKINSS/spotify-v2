import SearchBar from "./SearchBar"
import UserNav from "./userNav"

const MainNavBar = () => {
  return (
    <header className="flex justify-between items-center pt-2">
        <SearchBar />
        <UserNav />
    </header>
  )
}

export default MainNavBar