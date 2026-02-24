import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import { useMap } from "react-leaflet/hooks";
import "leaflet/dist/leaflet.css";
import { useFetchApi } from "../global/Global";
import { useEffect } from "react";
import L from "leaflet";

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function UpdateMap({ position }: { position: LatLngExpression }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(position);
  }, [position, map]);
  return null;
}

export default function Map() {
  const apiData = useFetchApi((state) => state.apiData);
  const loading = useFetchApi((state) => state.loading);
  const position: LatLngExpression = [
    apiData?.latitude ?? 0,
    apiData?.longitude ?? 0,
  ];

  return (
    <div className="p-7 dark:bg-gray-800 border bg-white ring-1 ring-black/10 dark:border-white/20 rounded-lg">
      <span className="mb-2 flex items-center dark:text-white font-bold text-lg gap-2">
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
            d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
          />
        </svg>
        LOCATION MAP
      </span>

      {/* --- Skeleton for first search only --- */}
      {loading && !apiData && (
        <div className="w-full h-[300px] md:h-[500px] animate-pulse bg-gray-300 dark:bg-gray-700 rounded-xl flex items-center justify-center">
          <p className="text-gray-500">Loading map...</p>
        </div>
      )}

      {/* --- Map container rendered only if apiData exists --- */}
      {apiData && (
        <div className="w-full h-[300px] md:h-[500px]">
          <MapContainer
            center={position}
            zoom={13}
            className="h-full w-full rounded-xl shadow-xl"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap"
            />
            <UpdateMap position={position} />

            <Marker position={position} icon={customIcon}>
              <Popup>
                {apiData?.city || "Location"} - {apiData?.country || "Country"}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      )}

      {!loading && !apiData && (
        <div className="w-full px-3 h-[300px] md:h-[500px] flex items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-xl">
          <p className="text-gray-500">Search for an IP to show map</p>
        </div>
      )}
    </div>
  );
}
