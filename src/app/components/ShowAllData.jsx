"use client";
import Image from "next/image";

import { assets } from "@/assets/assets";
import { Context } from "../hooks/Context";
import { useContext } from "react";
import Loading from "./Loading";

export default function ShowAllData() {
  const { isLoading, apiResponse, handelContextSubmit, promptHistory } =
    useContext(Context);

  function handelClick(prompt) {
    handelContextSubmit(prompt);
  }

  return (
    <>
      {isLoading ? (
        <>
          <Loading />
        </>
      ) : apiResponse ? (
        <h1 className=" my-3  flex gap-2 w-[90%] mx-auto ">
          <Image
            src={assets.gemini_icon}
            alt="Loading"
            width={40}
            height={40}
            className=" h-10 mt-10"
          />
          <div>
            <p className=" mb-4">{promptHistory[promptHistory.length - 1]} 😊</p>
            <p dangerouslySetInnerHTML={{ __html: apiResponse.replace(/^#+\s[]*/gm,'')}}></p>
          </div>
        </h1>
      ) : (
        <article className="grid grid-cols-[repeat(auto-fill, minmax(180px, 1fr))] grid-cols-2 lg:grid-cols-4 md:grid-cols-3  gap-3.5  mt-20">
          <div
            className={`flex h-[200px] bg-[#f0f4f9] p-[15px]  rounded-2xl flex-col justify-between items-end cursor-pointer hover:bg-[#e6eaf1]`}
            onClick={() =>
              handelClick(
                "Suggest beautiful places to see on an upcoming road trip"
              )
            }
          >
            <p>Suggest beautiful places to see on an upcoming road trip</p>
            <Image
              src={assets.compass_icon}
              width={40}
              height={40}
              alt="logo"
              className=" bg-white p-2 rounded-full"
            />
          </div>

          <div
            className={`flex h-[200px] bg-[#f0f4f9] p-[15px] rounded-2xl flex-col justify-between items-end cursor-pointer hover:bg-[#e6eaf1]`}
            onClick={() =>
              handelClick("Briefly summarize this concept: urban planning")
            }
          >
            <p>Briefly summarize this concept: urban planning</p>
            <Image
              src={assets.bulb_icon}
              width={40}
              height={40}
              alt="logo"
              className=" bg-white p-2 rounded-full"
            />
          </div>

          <div
            className={`flex h-[200px] bg-[#f0f4f9] p-[15px] rounded-2xl flex-col justify-between items-end cursor-pointer hover:bg-[#e6eaf1]`}
            onClick={() =>
              handelClick(
                "Brainstorm team bonding activities for our work retreat"
              )
            }
          >
            <p>Brainstorm team bonding activities for our work retreat</p>
            <Image
              src={assets.compass_icon}
              width={40}
              height={40}
              alt="logo"
              className=" bg-white p-2 rounded-full"
            />
          </div>
          <div
            className={`flex h-[200px] bg-[#f0f4f9] p-[15px] rounded-2xl flex-col justify-between items-end cursor-pointer hover:bg-[#e6eaf1]`}
            onClick={() =>
              handelClick("أريد شرح مبسط عن الذكاء الاصطناعي")
            }
          >
            <p>أريد شرح مبسط عن الذكاء الاصطناعي</p>
            <Image
              src={assets.code_icon}
              width={40}
              height={40}
              alt="logo"
              className=" bg-white p-2 rounded-full"
            />
          </div>
        </article>
      )}
    </>
  );
}
