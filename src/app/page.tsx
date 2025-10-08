'use client'
import ServicesList from '@/components/ui/Listing/ServicesListing/ServicesList';
import BackgroundMap from '@/components/ui/Maps/BackgroundMap';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useState } from 'react';

export default function HomaPage() {

    const [selectedAdress, SetEndereco] = useState('');
    return <>
        <BackgroundMap OnClicked={(endereco) => {
            console.log('Endereço selecionado:', endereco);
            SetEndereco(endereco);
            { console.log(` endereço selecionado: ${selectedAdress}`) }
        }} />
        <ThemeToggle />
        <ServicesList />
    </>
}
