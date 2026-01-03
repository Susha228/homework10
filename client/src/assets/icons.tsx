import { FaBook } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";
import { FiFlag } from "react-icons/fi";
import { MdOutlineAddReaction } from "react-icons/md";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineDescription } from "react-icons/md";
import { CiCircleRemove } from "react-icons/ci";

import './icons.css'

const icons = {
    book: <FaBook />,
    plus: <FaCirclePlus className='plus'/>,
    flag: <FiFlag />,
    reaction: <MdOutlineAddReaction />,
    date: <CiCalendarDate />,
    desc: <MdOutlineDescription />,
    remove: <CiCircleRemove />,
}

export default icons