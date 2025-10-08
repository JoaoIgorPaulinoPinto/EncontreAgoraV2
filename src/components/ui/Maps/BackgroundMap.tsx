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
import styles from "./BackgroundMap.module.css";

interface BackgroundMapProps {
  OnClicked: (endereco: string) => void;
}

const BackgroundMap = forwardRef(function MapSelector(
  { OnClicked }: BackgroundMapProps,
  ref
) {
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

    // 🏪 Lista de ícones de loja variados
    const storeIcons = [
      "https://cdn-icons-png.flaticon.com/512/1046/1046784.png", // loja genérica
      "https://cdn-icons-png.flaticon.com/512/3081/3081559.png", // restaurante
      "https://cdn-icons-png.flaticon.com/512/3721/3721927.png", // farmácia
      "https://cdn-icons-png.flaticon.com/512/869/869636.png", // mercado
      "https://cdn-icons-png.flaticon.com/512/684/684908.png", // oficina
    ];

    // 🗺️ Gera locais aleatórios próximos ao centro
    const generateRandomStores = (count = 20) => {
      const stores = [];
      for (let i = 0; i < count; i++) {
        const offsetLng = (Math.random() - 0.3) * 0.3; // deslocamento em longitude
        const offsetLat = (Math.random() - 0.3) * 0.3; // deslocamento em latitude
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

      const popup = new maplibregl.Popup({
        anchor: "bottom",
        offset: 15, // distância menor do marcador
        closeButton: false, // remove o botão de fechar
        closeOnClick: false, // não fecha ao clicar no mapa
        className: "custom-popup", // opcional, para estilos adicionais
      }).setHTML(`
  <buttom style="
  cursor:pointer;
    text-align:center;
    font-size:10px;      /* diminui o tamanho da fonte */
    user-select:none;    /* evita seleção de texto */
  ">
    <img src="${store.icon}"
         alt="${store.name}"
         style="width:25px;height:25px;border-radius:4px;margin-bottom:2px;pointer-events:none;" />
    <h4 style="margin:0;font-size:12px;pointer-events:none;">${store.name}</h4>
    <p style="margin:0;font-size:10px;color:#555;pointer-events:none;">${store.status}</p>
  </buttom>
`);
      // Associa popup ao marcador e abre automaticamente
      marker.setPopup(popup).togglePopup();
    });
    // 📍 Clique no mapa para escolher ponto manualmente
    // mapInstance.on("click", (e) => {
    //   const { lng, lat } = e.lngLat;

    //   if (markerRef.current) {
    //     markerRef.current.remove();
    //   }
    //   const newMarker = new maplibregl.Marker({ color: "#3b82f6" })
    //     .setLngLat([lng, lat])
    //     .addTo(mapInstance);

    //   newMarker
    //     .setPopup(
    //       new maplibregl.Popup({ offset: 25 }).setHTML(`
    //         <div style="text-align:center;">
    //           <img
    //             src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
    //             alt="Store"
    //             style="width:45px;height:45px;border-radius:8px;margin-bottom:6px;"
    //           />
    //           <div style="font-weight:600;color:#333;">Loja Central</div>
    //           <div style="font-size:12px;color:#666;">Aberta agora</div>
    //         </div>
    //       `)
    //     )
    //     .togglePopup();

    //   markerRef.current = newMarker;
    //   setLocalSelecionado({ lng, lat });

    //   fetch(`/api/geocode/?lat=${lat}&lng=${lng}`)
    //     .then((res) => res.json())
    //     .then((data) => {
    //       const enderecoEncontrado =
    //         data.results?.[0]?.formatted || "Endereço não encontrado";
    //       OnClicked(enderecoEncontrado);
    //     })
    //     .catch((err) => console.error("Erro ao buscar localização:", err));
    // });

    // setMap(mapInstance);
    // return () => mapInstance.remove();
  }, []);

  return <div className={styles.mapContainer} ref={mapContainer} />;
});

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
