import axios from "axios";

const Urls = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/local`;
console.log(Urls);
const loginUser = async (email: string, password: string) => {
  try {
    console.log(email, password);
    const response = await axios.post(Urls, {
      identifier: email,
      password: password,
    });
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};
export default loginUser;
