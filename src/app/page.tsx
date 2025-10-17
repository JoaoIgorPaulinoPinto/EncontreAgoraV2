"use client";
import ServicesList from "@/components/ui/Listing/ServicesListing/ServicesList";
import BackgroundMap from "@/components/ui/Maps/BackgroundMap";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useRef, useState } from "react";

export default function HomePage() {
  // Estado para armazenar o endereço selecionado
  const [selectedAddress, setSelectedAddress] = useState("");

  // Ref para acessar métodos do BackgroundMap
  const mapRef = useRef<{ value: { lat: number; lng: number } | null }>(null);

  // Função chamada quando o usuário clica no mapa
  const handleClicked = (endereco: string) => {
    setSelectedAddress(endereco);
    console.log("Endereço selecionado:", endereco);
  };

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      <BackgroundMap OnClicked={handleClicked} ref={mapRef} />

      {/* Exibir o endereço selecionado */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          color: "#fff",
          zIndex: 10,
        }}
      >
        Endereço selecionado: {selectedAddress || "Nenhum"}
      </div>

      <ThemeToggle />
      <ServicesList />
    </div>
  );
}
