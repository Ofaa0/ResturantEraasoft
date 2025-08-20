import LoginRightImgs from "../components/LoginRightImgs";
import LoginLeftForm from "../components/LoginLeftForm";
const LoginPage = () => {
  return (
    <>
      <div className="w-screen h-dvh bg-white flex justify-center items-center">
        <div className="container w-full h-full bg-white">
          <div
            id="big-flex"
            className="flex justify-center items-center w-full py-3 h-full"
          >
            <LoginRightImgs />
            <LoginLeftForm />
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
