'use client';
import React, {
    useImperativeHandle,
    forwardRef,
    useEffect,
    useRef,
    useState,
} from 'react';
import maplibregl from 'maplibre-gl';
import "@maptiler/sdk/dist/maptiler-sdk.css";
import { MapStyle } from '@maptiler/sdk';
import styles from './BackgroundMap.module.css';
interface BackgroundMapProps {
    OnClicked: (endereco: string) => void;
}

const BackgroundMap = forwardRef(function MapSelector(
    { OnClicked }: BackgroundMapProps,
    ref
) {
    const [localSelecionado, setLocalSelecionado] = useState<{ lng: number; lat: number } | null>(null);
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const [map, setMap] = useState<maplibregl.Map | null>(null);
    const markerRef = useRef<maplibregl.Marker | null>(null); // <<-- ref para o marcador

    useImperativeHandle(ref, () => ({
        value: localSelecionado,
    }));

    useEffect(() => {
        if (!mapContainer.current || map) return;

        const mapInstance = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://api.maptiler.com/maps/streets/style.json?key=NvrMIAXt7aMgks5V7Nmg",
            center: [-47.702042, -23.127497],
            zoom: 10,
        });


        mapInstance.addControl(new maplibregl.NavigationControl(), 'top-right');

        mapInstance.on("click", (e) => {
            const { lng, lat } = e.lngLat;

            if (markerRef.current) {
                markerRef.current.remove();
            }
            const newMarker = new maplibregl.Marker().setLngLat([lng, lat]).addTo(mapInstance);

            // Adiciona um popup ao marcador com as coordenadas
            newMarker.setPopup(
                new maplibregl.Popup({ offset: 25 })
                    .setHTML(`
                        <div >
                            <img src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="Location" style="width:40px;height:40px;border-radius:4px;margin-bottom:4px;" />
                        </div>
                    `)
            ).togglePopup();

            markerRef.current = newMarker;

            setLocalSelecionado({ lng, lat });

            fetch(`/api/geocode/?lat=${lat}&lng=${lng}`)
                .then((res) => res.json())
                .then((data) => {
                    const enderecoEncontrado = data.results?.[0]?.formatted || "Endereço não encontrado";
                    OnClicked(enderecoEncontrado);
                })
                .catch((err) => console.error("Erro ao buscar localização:", err));
        });
        setMap(mapInstance);

        return () => {
            mapInstance.remove();
        };
    }, []);

    return <div className={styles.mapContainer} ref={mapContainer} />;
});

export default BackgroundMap;
