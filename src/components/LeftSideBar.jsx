import { Link } from "react-router-dom";
import Logo from "../assets/Logo1.png";
import { GiHamburger } from "react-icons/gi";
import { LuFilePenLine, LuMessagesSquare } from "react-icons/lu";
import { TbDatabaseDollar } from "react-icons/tb";
import { VscSettings } from "react-icons/vsc";
import { useOrderList } from "../store";
import useLogin from "../hooks/useLogin";
const LeftSideBar = () => {
  const { openList } = useOrderList();
  const { logout } = useLogin();

  return (
    <div className="w-1/2 lg:w-1/4 px-4 bg-white h-full border-r-2 border-gray-300 flex flex-col gap-1">
      <img src={Logo} alt="Logo" />
      <div id="btns" className="flex flex-col">
        <Link
          to={"/pos"}
          className="text-black flex gap-3 items-center hover:bg-amber-400 transition py-3 px-3 rounded-2xl"
        >
          <GiHamburger />
          <p className="font-bold">Food & Drink</p>
        </Link>
        <Link
          to={"/dashboard"}
          className="text-black flex gap-3 items-center hover:bg-amber-400 transition py-3 px-3 rounded-2xl"
        >
          <LuMessagesSquare />
          <p className="font-bold">Message</p>
        </Link>
        <Link
          to={"/dashboard"}
          className="text-black flex gap-3 items-center hover:bg-amber-400 transition py-3 px-3 rounded-2xl"
        >
          <TbDatabaseDollar />
          <p className="font-bold">Bills</p>
        </Link>
        <Link
          to={"/dashboard"}
          className="text-black flex gap-3 items-center hover:bg-amber-400 transition py-3 px-3 rounded-2xl"
        >
          <VscSettings />
          <p className="font-bold">Settings</p>
        </Link>
        <div
          onClick={openList}
          className="btn btn-error btn-soft capitalize w-full font-medium text-[14px] mb-2"
        >
          <LuFilePenLine />
          <p className="font-bold">Order List</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="btn btn-warning w-full self-end text-[20px]"
      >
        Log Out
      </button>
    </div>
  );
};

export default LeftSideBar;
