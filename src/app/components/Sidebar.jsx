"use client";

import Image from "next/image";
import { assets } from "../../assets/assets";
import { useTogelNav } from "../hooks/useTogelNav";

const ShowButtom = ({ title, icon }) => (
  <h1 className="flex gap-2 items-center cursor-pointer hover:bg-[#e6eaf1] transition-all duration-200 my-1 py-3 px-2 rounded-3xl">
    <Image src={icon} width={20} height={20} alt="icon" />
    <p className="">{title}</p>
  </h1>
);
export default function Sidebar() {
  const [isOpen, setIsOpen] = useTogelNav(false);

  return (
    <nav className=" hidden md:flex py-7 px-4 min-w-[7%] bg-[#f0f4f9]  flex-col justify-between">
      {/* top */}
      <div>
        <Image
          src={assets.menu_icon}
          width={20}
          alt="logo"
          height={20}
          className=" cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />
        <div className=" cursor-pointer bg-[#e6eaf1] flex items-center w-fit rounded-4xl p-2 text-nowrap overflow-hidden text-[#7e7e7e] mt-10">
          <Image src={assets.plus_icon} width={20} alt="Add" height={20} />
          {isOpen && <span className="text-sm ml-2">New Chat</span>}
        </div>

        {isOpen && (
          <div>
            <h1 className="mt-7 mb-5">Recent</h1>
            <div className=" flex gap-1 items-center hover:bg-[#e6eaf1] transition-all duration-200 py-2.5 px-1.5 rounded-3xl cursor-pointer text-nowrap overflow-hidden">
              <Image
                src={assets.message_icon}
                width={20}
                height={20}
                alt="icon"
              />
              <p>what is react...</p>
            </div>
          </div>
        )}
      </div>
      {/* buttom */}
      <div>
        <ShowButtom title={isOpen && "Healp"} icon={assets.question_icon} />
        <ShowButtom title={isOpen && "Activity"} icon={assets.history_icon} />
        <ShowButtom title={isOpen && "Settings"} icon={assets.setting_icon} />
      </div>
    </nav>
  );
}
