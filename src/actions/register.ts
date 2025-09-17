import axios from "axios";
const Urls = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/local/register`;
console.log(Urls);
const registerUser = async (
  firstname: string,
  lastname: string,
  email: string,
  password: string
) => {
  try {
    const response = await axios.post(Urls, {
      username: firstname + " " + lastname,
      email: email,
      password: password,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export default registerUser;