import { Outlet } from "react-router-dom";
import LeftSideBar from "../components/LeftSideBar";
import OrderList from "../components/OrderList";
import { useOrderList } from "../store";
import { AnimatePresence } from "motion/react";

const MainLayout = () => {
  const { listState } = useOrderList();
  return (
    <>
      <div className="flex w-screen h-dvh">
        <AnimatePresence>{listState && <OrderList />}</AnimatePresence>
        <LeftSideBar />
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
