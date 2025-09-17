export const startSession = (user: any, jwt: string) => {
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("jwt", jwt);
};