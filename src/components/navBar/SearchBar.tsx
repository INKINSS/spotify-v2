import { FaSpotify } from "react-icons/fa";
import { HiMiniHome } from "react-icons/hi2";
import { RiSearchLine } from "react-icons/ri";
import { IoIosAlbums } from "react-icons/io";

const SearchBar = () => {
  return (
    <header className="flex items-center gap-6 w-1/2">
        <figure>
            <FaSpotify size={'2rem'} fill="white" />
        </figure>
        <div className="flex justifi-center items-center gap-2 flex-1">
            <figure className="bg-grayLight rounded-full size-12 flex items-center justify-center">
                <HiMiniHome size={'1.6rem'} fill="white" />
            </figure>
            <div className="flex items-center bg-grayLight rounded-full px-2 w-full justify-between">
                <div className="flex items-center w-full">
                    <figure className="size-12 flex items-center justify-center">
                    <RiSearchLine className="fill-grayExtraLight" size={'1.6rem'} />
                </figure>
                <input className="text-grayExtraLight focus:outline-none border-r border-grayExtraLight w-full" type="text" placeholder="¿Qué quieres reproducir?" />
                </div>
            <figure className="size-12 flex items-center justify-center">
                <IoIosAlbums className="fill-grayExtraLight" size={'1.6rem'} />
            </figure>
            </div>
        </div>
    </header>
  )
}

export default SearchBar