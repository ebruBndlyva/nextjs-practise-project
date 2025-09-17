
import { create } from 'zustand'

const useAuthStore = create((set)=>({
    jwt:"",
    loader:false,
    setJwt: (token: string) => set({ jwt: token }),
    setLoader: (loading: boolean) => set({ loader: loading }),
}))
export default useAuthStore;