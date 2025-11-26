"use client";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { useContext, useRef } from "react";
import { Context } from "../hooks/Context";
import Loading from "./Loading";

export default function Input() {
  console.log("=======Render======");

  // const [apiResponse, setapiResponse] = useState(null);
  // const [isLoading, setLoading] = useTogelNav(false);

  const inputRef = useRef(null);

  // const handelSubmit = async () => {
  //   const prompt = inputRef.current.value;
  //   // console.log(prompt);
  //   if (prompt === "") {
  //     alert("you Should Enter Text in input");
  //   } else {
  //     try {
  //       setLoading(true);
  //       inputRef.current.value = "";
  //       const response = await GeminiApi(prompt);
  //       console.log("Clint", response);
  //       setapiResponse(response.choices[0].message.content);
  //       // console.log(apiResponse);
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  // };

  const {  handelContextSubmit, promptHistory } =
    useContext(Context);
  function handelSubmit() {
    const prompt = inputRef.current.value;
    handelContextSubmit(prompt);
    if (prompt.trim() !== "") {
      inputRef.current.value = "";
    }
  }


  return (
    <div className="text-center mt-10 lg:mt-0">
      {/* Input */}
      <div className=" bg-[#f0f4f9] p-4 flex rounded-4xl items-center justify-between">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter a prompt here"
          // outline-0
          className=" font-semibold text-[17px] w-[50%] flex-2 outline-0"
        />
        <div className=" flex items-center gap-1">
          <Image
            src={assets.gallery_icon}
            alt="glarey"
            width={30}
            height={30}
            className=" cursor-pointer"
          />
          <Image
            src={assets.mic_icon}
            alt="Send"
            width={30}
            height={30}
            className=" cursor-pointer"
          />
          <Image
            src={assets.send_icon}
            alt="Voise"
            width={30}
            height={30}
            className={`cursor-pointer `}
            onClick={handelSubmit}
          />
        </div>
      </div>
      {/* Footer */}
      <h1 className=" pt-3">By 😊 Mohammed Kamal Eldien</h1>
    </div>
  );
}

//   const handelSubmit = async () => {
//   const prompt = inputRef.current.value;

//   if (prompt === "") {
//     alert("You should enter text in input");
//   } else {
//     try {
//       setLoading(true);
//       inputRef.current.value = "";
//       // إرسال الطلب إلى الـ API
//       const response = await fetch("/api/routes", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ prompt }),
//       });

//       // تحويل الاستجابة إلى JSON
//       const data = await response.json();
//       console.log("API Response:", data);

//       // ✅ هنا نستخدم data وليس response
//       if (data?.choices?.length) {
//         setapiResponse(data.choices[0].message.content);
//       } else {
//         setapiResponse("No valid response from API");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       setapiResponse("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   }
// };
// const response = await fetch("/api/routes", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ prompt }),
// });
// const data = await response.json();
// console.log(data);
// setapiResponse(data.choices[0].message.content);
// console.log(apiResponse);
