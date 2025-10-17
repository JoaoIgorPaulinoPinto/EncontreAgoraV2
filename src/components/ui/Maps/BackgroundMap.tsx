"use client";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import maplibregl from "maplibre-gl";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import { StorePopup } from "./StorePopup";

interface BackgroundMapProps {
  OnClicked: (endereco: string) => void;
}

export interface BackgroundMapRef {
  value: { lng: number; lat: number } | null;
}

const BackgroundMap = forwardRef<BackgroundMapRef, BackgroundMapProps>(
  ({ OnClicked }, ref) => {
    const [localSelecionado, setLocalSelecionado] = useState<{
      lng: number;
      lat: number;
    } | null>(null);

    const mapContainer = useRef<HTMLDivElement | null>(null);
    const [map, setMap] = useState<maplibregl.Map | null>(null);
    const markerRef = useRef<maplibregl.Marker | null>(null);

    useImperativeHandle(ref, () => ({
      value: localSelecionado,
    }));

    useEffect(() => {
      if (!mapContainer.current || map) return;

      const mapInstance = new maplibregl.Map({
        container: mapContainer.current,
        style:
          "https://api.maptiler.com/maps/streets-v2-dark/style.json?key=NvrMIAXt7aMgks5V7Nmg",
        center: [-47.702042, -23.127497],
        zoom: 10,
      });

      mapInstance.addControl(new maplibregl.NavigationControl(), "top-right");

      // Lista de ícones
      const storeIcons = [
        "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
        "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
        "https://cdn-icons-png.flaticon.com/512/3721/3721927.png",
        "https://cdn-icons-png.flaticon.com/512/869/869636.png",
        "https://cdn-icons-png.flaticon.com/512/684/684908.png",
      ];

      // Gera lojas aleatórias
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

      mapInstance.on("click", (e) => {
        const { lng, lat } = e.lngLat;

        if (markerRef.current) markerRef.current.remove();

        const newMarker = new maplibregl.Marker({ color: "#3b82f6" })
          .setLngLat([lng, lat])
          .addTo(mapInstance);

        newMarker
          .setPopup(
            new maplibregl.Popup({ offset: 25 }).setHTML(`
              <div style="text-align:center;">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
                  alt="Store"
                  style="width:45px;height:45px;border-radius:8px;margin-bottom:6px;"
                />
                <div style="font-weight:600;color:#333;">Loja Central</div>
                <div style="font-size:12px;color:#666;">Aberta agora</div>
              </div>
            `)
          )
          .togglePopup();

        markerRef.current = newMarker;
        setLocalSelecionado({ lng, lat });

        fetch(`/api/geocode/?lat=${lat}&lng=${lng}`)
          .then((res) => res.json())
          .then((data) => {
            const enderecoEncontrado =
              data.results?.[0]?.formatted || "Endereço não encontrado";
            OnClicked(enderecoEncontrado);
          })
          .catch((err) => console.error("Erro ao buscar localização:", err));
      });

      setMap(mapInstance);
      return () => mapInstance.remove();
    }, [OnClicked, map]);

    // ✅ Retorno obrigatório do JSX
    return <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />;
  }
);

BackgroundMap.displayName = "BackgroundMap";

export default BackgroundMap;

// https://api.maptiler.com/maps/streets/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/hybrid/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/bright/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/basic/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/outdoor/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/positron/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/darkmatter/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-v2-dark/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/toner/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/terrain/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-basic/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-basic-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-hybrid/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-hybrid-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-night/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-night-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-navigation/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-navigation-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-satellite/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-satellite-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-satellite-night/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-satellite-night-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/bright-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/outdoor-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/positron-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/darkmatter-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/toner-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/terrain-v2/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-basic-v3/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-hybrid-v3/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-night-v3/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-navigation-v3/style.json?key=NvrMIAXt7aMgks5V7Nmg
// https://api.maptiler.com/maps/streets-satellite-v3/style.json?key=NvrMIAXt7aMgks5V7Nmg
