import { useRef, useState } from "react";
import { domain, useCheckoutModal, useOrderList } from "../store";
import axios from "axios";
import toast from "react-hot-toast";
import { InvoiceRepo } from "../data/Repo";

const CheckoutModal = () => {
  const { orderList, closeList, clearOrderList } = useOrderList();
  const [moneyPaid, setMoneyPaid] = useState(0);
  const total = useOrderList((state) => state.calcTotalList());
  const { closeModal } = useCheckoutModal();
  const payType = useRef();

  const saveInvoice = () => {
    InvoiceRepo.post_invoice(orderList, payType.current.value)
      .then((res) => {
        let currentInvoiceDocumentId = res.data.data.documentId;
        orderList.forEach(async (item) => {
          await axios.post(domain + "/api/invoice-items", {
            data: {
              qty: item.qty,
              products: item.documentId,
              invoice: currentInvoiceDocumentId,
            },
          });
        });
        closeModal();
        closeList();
        clearOrderList();
        toast.success("Your invoice is saved successfully");
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div
        onClick={(e) => {
          e.stopPropagation();
          closeModal();
        }}
        className=" w-full h-full bg-black/60 fixed top-0 left-0 flex justify-center items-start py-4 z-[500]"
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="bg-white w-[90%] md:w-[55%] lg:w-[40%] max-h-full overflow-auto px-3 py-0 rounded-2xl"
        >
          <h1 className="text-3xl font-black bg-white text-gray-900 text-center pt-2 uppercase w-full sticky top-0 z-[501] overflow-hidden">
            Your total Bill is : {total} EGP
          </h1>
          <h1 className="text-2xl font-bold bg-white text-gray-900 text-center pb-2 uppercase w-full sticky top-0 z-[501] overflow-hidden">
            Your remain is :{" "}
            <span
              className={
                moneyPaid - total >= 0 ? "text-green-500" : "text-red-500"
              }
            >
              {moneyPaid - total}
            </span>{" "}
            EGP
          </h1>
          <div className="py-3 flex flex-col w-full overflow-auto">
            {orderList.map((el, index) => (
              <div
                key={el.documentId}
                className="flex justify-between items-center py-1.5 border-b border-gray-200"
              >
                <h3 className="text-gray-900 text-[20px] font-bold w-1/2">
                  {index + 1} - {el.name}
                </h3>
                <p className="text-gray-900 font-medium">
                  {el.price} EGP x {el.qty} = {el.price * el.qty} EGP
                </p>
              </div>
            ))}
          </div>
          <div className="bg-white w-full flex flex-col gap-2 py-1.5 sticky bottom-0 print:hidden">
            <input
              onChange={(e) => setMoneyPaid(e.target.value)}
              type="number"
              className="input input-info w-full"
              placeholder="Enter Money Amount Here"
            />
            <select
              ref={payType}
              className="select select-info w-full"
              name=""
              id=""
            >
              <option value={"cash"}>Cash</option>
              <option value={"visa"}>Visa</option>
            </select>
            <button
              onClick={saveInvoice}
              className="btn btn-warning w-full text-[22px] font-medium uppercase"
              disabled={moneyPaid < total ? true : false}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutModal;
