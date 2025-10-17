"use client";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import maplibregl from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import styles from "./BackgroundMap.module.css";
import { StorePopup } from "./StorePopup";

export default function BackgroundMap() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map) return;

    const mapInstance = new maplibregl.Map({
      container: mapContainer.current,
      style:
        "https://api.maptiler.com/maps/streets-v2-dark/style.json?key=NvrMIAXt7aMgks5V7Nmg",
      center: [-47.702042, -23.127497],
      zoom: 10,
    });
    setMap(mapInstance);
    mapInstance.addControl(new maplibregl.NavigationControl(), "top-right");

    const storeIcons = [
      "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
      "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
      "https://cdn-icons-png.flaticon.com/512/3721/3721927.png",
      "https://cdn-icons-png.flaticon.com/512/869/869636.png",
      "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    ];

    const generateRandomStores = (count = 20) => {
      const stores = [];
      for (let i = 0; i < count; i++) {
        const offsetLng = (Math.random() - 0.3) * 0.3;
        const offsetLat = (Math.random() - 0.3) * 0.3;
        stores.push({
          lng: -47.702042 + offsetLng,
          lat: -23.127497 + offsetLat,
          name: `Loja ${i + 1}`,
          icon: storeIcons[Math.floor(Math.random() * storeIcons.length)],
          status: Math.random() > 0.5 ? "Aberta agora" : "Fechada",
        });
      }
      return stores;
    };

    const stores = generateRandomStores();

    stores.forEach((store) => {
      const marker = new maplibregl.Marker({ color: "#ff4d4d" })
        .setLngLat([store.lng, store.lat])
        .addTo(mapInstance);

      const popupNode = document.createElement("div");
      const root = createRoot(popupNode);
      root.render(
        <StorePopup
          store={store}
          onClick={() => alert(`Clicou na ${store.name}!`)}
        />
      );

      const popup = new maplibregl.Popup({
        anchor: "bottom",
        offset: 15,
        closeButton: false,
        closeOnClick: false,
        className: "custom-popup",
      }).setDOMContent(popupNode);

      marker.setPopup(popup).togglePopup();
    });
  }, [map]);

  return <div ref={mapContainer} className={styles.mapContainer} />;
}
