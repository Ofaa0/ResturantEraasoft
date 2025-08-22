import * as Yup from "yup";

export const initialValuesLoginForm = { email: "", password: "", rememberMe: false };
export const validationSchemaLoginForm = Yup.object({
  email: Yup.string().required().email(),
  password: Yup.string().required(),
});
