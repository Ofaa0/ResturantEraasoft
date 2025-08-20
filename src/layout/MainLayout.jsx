import { Link, Outlet } from "react-router-dom";
import Logo from "../assets/Logo1.png";
import { RiDashboardHorizontalFill } from "react-icons/ri";
import { GiHamburger } from "react-icons/gi";
import { LuMessagesSquare } from "react-icons/lu";
import { TbDatabaseDollar } from "react-icons/tb";
import { VscSettings } from "react-icons/vsc";

const MainLayout = () => {
  return (
    <>
      <div className="flex w-screen h-dvh">
        <div className="w-1/4 px-4 bg-white h-full border-r-2 border-gray-300 flex flex-col gap-8">
          <img src={Logo} alt="Logo" />
          <div id="btns" className="flex flex-col gap-4">
            {/* <Link
              to={"/dashboard"}
              className="text-black flex gap-1 items-center  bg-amber-400 py-5 px-3 rounded-2xl"
            >
              <RiDashboardHorizontalFill />
              <p className="font-bold">Dashboard</p>
            </Link> */}
            <Link
              to={"/dashboard"}
              className="text-black flex gap-3 items-center bg-amber-400 py-5 px-3 rounded-2xl"
            >
              <GiHamburger />
              <p className="font-bold">Food & Drink</p>
            </Link>
            <Link
              to={"/dashboard"}
              className="text-black flex gap-3 items-center py-5 px-3 rounded-2xl"
            >
              <LuMessagesSquare />
              <p className="font-bold">Message</p>
            </Link>
            <Link
              to={"/dashboard"}
              className="text-black flex gap-3 items-center py-5 px-3 rounded-2xl"
            >
              <TbDatabaseDollar />
              <p className="font-bold">Bills</p>
            </Link>
            <Link
              to={"/dashboard"}
              className="text-black flex gap-3 items-center py-5 px-3 rounded-2xl"
            >
              <VscSettings />
              <p className="font-bold">Settings</p>
            </Link>
          </div>
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
