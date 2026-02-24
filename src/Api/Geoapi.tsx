import { getUserIP } from "../global/Global";
import { useFetchApi } from "../global/Global";
import Themebutton from "../Theme/Themebutton";
import isIP from "validator/lib/isIP";
import Getmyip from "./Getmyip";

function Geoapi() {
  return (
    <>
      <div className=" flex flex-col place-items-center md:flex-row md:justify-between mb-7">
        <div className="">
          <div className="text-2xl text-center md:text-left font-bold dark:text-white mb-2">
            IP Address Finder
          </div>
          <div>Discover location and details of any IP address</div>
        </div>
        <div className="flex md:flex-col gap-1">
          <Themebutton />

          <Getmyip />
        </div>
      </div>

      <Input />
    </>
  );
}

export default Geoapi;
export function Input() {
  const address = getUserIP((state) => state.ip);
  const updateIp = getUserIP((state) => state.updateIp);
  const callingApi = useFetchApi((state) => state.fetchApi);
  const setError = useFetchApi((state) => state.seterror);
  const error = useFetchApi((state) => state.error);
  const loading = useFetchApi((state) => state.loading);
  const validating = async (address: string) => {
    if (!address.trim()) {
      setError("IP address is required");
      return;
    }
    if (!isIP(address)) {
      setError("Invalid IP address");
      return;
    }
    await callingApi(address);
    setError("");
  };
  const handleOnKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      validating(address);
    }
  };

  return (
    <>
      <div className="  p-9 rounded-xl dark:bg-gray-800 border bg-white ring-1 ring-black/10 border-white/20 mb-7">
        <label className="font-bold">Enter IP Address</label>
        {error && <div className="text-red-500 opacity-75">{error}</div>}
        <div className="flex flex-col  gap-4 md:flex-row md:gap-2 mt-3">
          <input
            className="w-full border dark:border-white/20 dark:bg-gray-900  bg-white ring-1 ring-black/10 border-bg-gray-900 outline-none rounded-md p-3"
            type="text"
            onKeyDown={handleOnKeyDown}
            value={address}
            onChange={(e) => updateIp(e.target.value)}
            placeholder="e.g,8.8.8.8"
          />

          <button
            disabled={loading}
            onClick={() => validating(address)}
            className="dark:bg-blue-800 text-white bg-black hover:bg-gray-800 font-bold dark:hover:bg-blue-900 p-3 px-5  rounded-md"
          >
            {loading ? (
              <div className="flex justify-center ">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500" />
              </div>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </div>
    </>
  );
}
