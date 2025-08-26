import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useState } from "react";
import useLogin from "../hooks/useLogin";
import { LuEyeClosed } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";
import {
  initialValuesLoginForm,
  validationSchemaLoginForm,
} from "../store/Validators";
import { useLocation } from "react-router-dom";

const LoginLeftForm = () => {
  const location=useLocation()
  const { login, checkRole } = useLogin();
  const [seePass, setSeePass] = useState(false);
  const toggleSeePass = () => {
    setSeePass(!seePass);
  };
  // useEffect(() => {
  //   checkRole();
  // }, [location.pathname]);

  return (
    <div className="w-[50%] bg-white flex justify-center">
      <div className="w-[60%]">
        <Formik
          validationSchema={validationSchemaLoginForm}
          onSubmit={login}
          initialValues={initialValuesLoginForm}
        >
          <Form className="flex flex-col px-4 py-14 gap-4 justify-center">
            <div>
              <h1 className="text-2xl text-black">Welcome Back!</h1>
              <p className="text-gray-300">Please, sign in to continue</p>
            </div>
            <div className="flex flex-col gap-2">
              <Field
                type="email"
                name="email"
                className="input bg-gray-100 text-gray-500 px-3 py-4 w-full"
                placeholder="Enter your email"
              />
              <ErrorMessage
                className="text-red-500"
                component={"p"}
                name="email"
              ></ErrorMessage>
              <div className="relative">
                <Field
                  type={seePass ? "text" : "password"}
                  name="password"
                  className="input bg-gray-100 text-gray-500 px-3 py-4 w-full"
                  placeholder="Enter your password"
                />
                {seePass ? (
                  <MdRemoveRedEye
                    onClick={toggleSeePass}
                    className="text-primary text-[22px] cursor-pointer absolute right-2.5 top-[50%] z-40 -translate-y-1/2 font-black"
                  />
                ) : (
                  <LuEyeClosed
                    onClick={toggleSeePass}
                    className="text-primary text-[22px] cursor-pointer absolute right-2.5 top-[50%] z-40 -translate-y-1/2 font-black"
                  />
                )}
              </div>
              <ErrorMessage
                className="text-red-500"
                component={"p"}
                name="password"
              ></ErrorMessage>
              <label
                htmlFor="rememberMe"
                className="text-gray-900 cursor-pointer"
              >
                <Field
                  id="rememberMe"
                  type="checkbox"
                  name="rememberMe"
                  className="checkbox checkbox-primary w-[20px] h-[20px] mr-2"
                />
                Remeber Me
              </label>
            </div>
            <button
              type="submit"
              className="btn btn-warning w-full text-[18px]"
            >
              Sign In
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default LoginLeftForm;
