import { useEffect, useState } from "react";

function Getmyip() {
  interface ipType {
    ip: string;
  }
  const [ip, setIp] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const getMyIp = async () => {
      try {
        const res = await fetch(`https://api.ipify.org?format=json`);
        if (!res.ok) {
          throw new Error("Failed to fetch IP");
        }

        const data: ipType = await res.json();
        setIp(data.ip);
      } catch (err) {
        console.error("Error fetching IP:", err);
      }
    };

    getMyIp();
  }, []);

  return (
    <button
      disabled={copied}
      className="flex  dark:bg-gray-800 border bg-white ring-1 ring-black/10 justify-center md:text-lg text-sm p-2 font-bold dark:border-white/20 rounded-lg gap-2  hover:bg-gray-100 dark:hover:bg-gray-700"
      onClick={copyToClipboard}
    >
      {copied ? "Copied!" : "Copy Your IP"}
    </button>
  );
}
export default Getmyip;
