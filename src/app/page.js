// "use client";
import Main from "./components/Main";
import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <div className="flex h-fit lg:h-screen">
      <Sidebar />
      <Main />
    </div>
  );
}
