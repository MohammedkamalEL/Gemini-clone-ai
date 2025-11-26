import Image from "next/image";
import ShowAllData from "./ShowAllData";
import { assets } from "@/assets/assets";
import Input from "./Input";

export default function Main() {
  return (
    <main className="grow px-5">
      <section className="flex items-center justify-between p-5">
        <h1 className="font-semibold text-2xl text-gray-500">Gemini</h1>
        <Image
          src={assets.user_icon}
          alt="avatar"
          width={40}
          height={40}
          className=" rounded-full"
        />
      </section>
      <article className=" max-w-[900px] mx-auto min-h-[90%]  justify-between  flex flex-col">
        {/* title */}
        <div className="">
          <h1 className="text-5xl text-gray-300 font-semibold p-5 pl-0 my-10 ">
            <span className=" bg-linear-to-r from-[#558cf4] to-[#d16576] bg-clip-text text-transparent mb-4 inline-block">
              Hello, User.
            </span>
            <br />
            How can I help you today?
          </h1>

          {/* great */}
          {/* <div className="grid grid-cols-[repeat(auto-fill, minmax(180px, 1fr))] grid-cols-2 lg:grid-cols-4 md:grid-cols-3  gap-3.5  mt-20"> */}
          <div>
            <ShowAllData
            />
          </div>
        </div>
        {/* Buttom */}
        <div className=" ">
          <Input />
        </div>
      </article>
    </main>
  );
}
