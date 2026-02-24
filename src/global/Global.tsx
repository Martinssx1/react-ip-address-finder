import { create } from "zustand";

export const getUserIP = create<ipData>((set) => ({
  ip: "",
  emptyIp: () => set({ ip: "" }),
  updateIp: (newIp) => set({ ip: newIp }),
  error: null,
}));
interface ipData {
  ip: string;
  emptyIp: () => void;
  updateIp: (newIp: string) => void;
  error: string | null;
}
type apiResponse = {
  success: boolean;
  ip: string;
  connection: {
    isp: string;
  };
  timezone: {
    id: string;
    utc: string;
  };
  country: string;
  latitude: number;
  longitude: number;
  city: string;
};

interface apiData {
  apiData: apiResponse | null;
  loading: boolean;
  error: string | null;
  seterror: (errorMsg: string) => void;
  fetchApi: (address: string) => Promise<void>;
}
export const useFetchApi = create<apiData>((set) => ({
  apiData: null,
  loading: false,
  error: null,
  seterror: (errorMsg: string) => set({ error: errorMsg }),
  fetchApi: async (address) => {
    try {
      set({ loading: true });
      const res = await fetch(`https://ipwho.is/${address}`);
      if (!res.ok) {
        set({ error: "Invalid IP address" });
        return;
      }
      const data: apiResponse = await res.json();

      set({ apiData: data });
    } catch (err) {
      set({ error: "Failed to fetch API data" });
      console.error("Error fetching API data:", err);
    } finally {
      set({ loading: false });
    }
  },
}));
