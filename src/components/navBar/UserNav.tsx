import { MdFileDownload } from "react-icons/md";
import { MdNotificationsNone } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { Button } from "../ui/button"
import { Avatar, AvatarFallback } from "../ui/avatar";

const UserNav = () => {
  return (
    <div className="flex gap-8">
        <div>
            <Button className="bg-white text-black font-bold rounded-full hover:scale-105 hover:bg-white">Descubrir Premium</Button>
            <Button className="bg-transparent text-grayExtraLight font-bold hover:scale-105 hover:bg-transparent hover:text-white"><MdFileDownload className="fill-grayExtraLight" size={'1.6rem'} /> Instlar App</Button>
        </div>
        <div className="flex items-center gap-6">
            <figure>
            <MdNotificationsNone className="fill-grayExtraLight" size={'1.6rem'} />
        </figure>   
        <figure>
            <FaUsers className="fill-grayExtraLight" size={'1.6rem'} />
        </figure>
        <Avatar>
            <AvatarFallback className="bg-indigo-400 text-white">SA</AvatarFallback>
        </Avatar>
    </div>
    </div>
  )
}

export default UserNav