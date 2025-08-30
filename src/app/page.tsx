'use client'
import BackgroundMap from '@/components/ui/Maps/BackgroundMap'
import NavigationMenu from '@/components/ui/NavigationMenus/NavgationMenu';
import ServicesList from '@/components/ui/Listing/ServicesListing/ServicesList';
import ThemeToggle from '@/components/ThemeToggle';
import { useState } from 'react';
import DropdownFilter from '@/components/ui/Filters/DropdownFilter/DropdownFilter';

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