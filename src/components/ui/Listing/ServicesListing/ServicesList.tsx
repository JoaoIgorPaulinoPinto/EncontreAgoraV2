import styles from '@/components/ui/Listing/ServicesListing/ServicesList.module.css';
import CardList from '@/components/ui/Listing/ListingCard/CardList';
import DropdownFilter from '@/components/ui/Filters/DropdownFilter/DropdownFilter';
import DistanceSelectorFilter from '../../Filters/DistanceSelectorFilter/DistanceSelectorFilter';
import useIsMobile from '@/resources/useIsMobile';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ServicesList() {
    const [collapsed, setCollapsed] = useState(true);
    const isMobile: boolean = useIsMobile();

    // Se for desktop, sempre expandido
    const showContent = isMobile ? !collapsed : true;

    return (
        <div className={`
            ${isMobile ? (collapsed ? styles.collapsed : styles.ListServices) : styles.desktop}
        `}>
            <div className={styles.title}>
                Serviços
                {isMobile && (
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className={styles.toggleBtn}
                    >
                        {collapsed ? <ChevronUp /> : <ChevronDown />}
                    </button>
                )}
            </div>

            {
                showContent && (
                    <>
                        <div className={styles.filters}>

                            <DistanceSelectorFilter />
                            <DropdownFilter
                                options={["Serviço 1", "Serviço 2", "Serviço 3", "Serviço 4", "Serviço 5"]}
                                placeholder="Serviços"
                                onSelect={(value) => console.log("Selecionado:", value)}
                            />
                        </div>


                        <div className={styles.scrollArea}>
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                            <CardList />
                        </div>
                    </>
                )
            }
        </div >
    );
}
