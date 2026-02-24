import { useFetchApi } from "./global/Global";
function Info() {
  const loading = useFetchApi((state) => state.loading);
  const apiResponse = useFetchApi((state) => state.apiData);
  return (
    <div className=" flex flex-wrap w-full gap-5 mb-7  font-bold">
      <div className="flex-1 p-5 dark:bg-gray-800 border dark:border-white/20 bg-white ring-1 ring-black/10 rounded-md">
        <div className="flex flex-col mb-3">
          <div className="flex gap-2  min-w-[200px] ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
              />
            </svg>
            IP ADDRESS
          </div>
        </div>
        {loading ? (
          <div className="p-5 rounded-lg border animate-pulse">
            <div className="h-3 w-full bg-gray-300 rounded" />
            <div className=" rounded-xl bg-gray-300" />
          </div>
        ) : (
          apiResponse?.ip ?? "_._._._"
        )}
      </div>
      <div className="flex-1 p-5 dark:bg-gray-800 border dark:border-white/20 bg-white ring-1 ring-black/10 rounded-md">
        <div className="flex flex-col mb-3">
          <div className="flex gap-2 min-w-[200px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z"
              />
            </svg>
            ISP
          </div>
        </div>
        {apiResponse?.connection?.isp ?? "Not Available"}
      </div>
      <div className="flex-1 p-5 dark:bg-gray-800 border dark:border-white/20 bg-white ring-1 ring-black/10 rounded-md">
        <div className="flex flex-col mb-3">
          <div className="flex gap-2  min-w-[200px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            LOCATION
          </div>
        </div>
        {apiResponse?.city ?? "Unknown"}, {apiResponse?.country ?? "Unknown"}
      </div>

      <div className="flex-1 p-5 dark:bg-gray-800 border dark:border-white/20 bg-white ring-1 ring-black/10 rounded-md">
        <div className="flex flex-col mb-3">
          <div className="flex gap-2 min-w-[200px] ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            LOCAL TIME
          </div>
        </div>
        {apiResponse?.timezone.utc ?? "--:--:--"}
      </div>
    </div>
  );
}

export default Info;
