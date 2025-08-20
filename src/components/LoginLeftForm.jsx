import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

const LoginLeftForm = () => {
  const validationSchema = Yup.object({
    email: Yup.string().required().email(),
    password: Yup.string().required(),
  });
  const handleSubmit = (values) => {};
  return (
    <div className="w-[50%] bg-white flex justify-center">
      <div className="w-[60%]">
        <Formik
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          initialValues={{ email: "", password: "" }}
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
              <Field
                type="password"
                name="password"
                className="input bg-gray-100 text-gray-500 px-3 py-4 w-full"
                placeholder="Enter your password"
              />
              <ErrorMessage
                className="text-red-500"
                component={"p"}
                name="password"
              ></ErrorMessage>
            </div>
            <button className="btn btn-warning w-full text-[18px]">
              Sign In
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default LoginLeftForm;
