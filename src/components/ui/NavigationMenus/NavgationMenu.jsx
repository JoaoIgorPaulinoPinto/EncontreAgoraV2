'use client';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';
export default function NavigationMenu() {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter();

  const handleClick = (rota) => {
    router.push(`/${rota}`);
    setExpanded(false);
  };

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      className="mt-8 absolute top-0 left-1/2 -translate-x-1/2 w-[95%] min-h-[80px] 
                 px-4 rounded-2xl shadow-xl z-[1000] 
                 bg-background /90 backdrop-blur-3xl flex items-center justify-between font-sans"
    >
      <Container fluid className="flex items-center justify-between">
        {/* Logo */}
        <Navbar.Brand className="font-bold text-white text-lg pl-4">
          <label className="text-2xl cursor-pointer">AE</label>
        </Navbar.Brand>

        {/* Toggle */}
        <Navbar.Toggle
          aria-controls="navbarNav"
          onClick={() => setExpanded((exp) => !exp)}
          className="border-none bg-transparent text-white text-xl cursor-pointer"
        />

        <Navbar.Collapse id="navbarNav">
          <Nav className="me-auto flex gap-2">
            {/* Botões */}
            <button
              onClick={() => handleClick('#')}
              className="text-white px-3 py-1.5 rounded-lg text-sm transition-all 
                         hover:text-xl"
            >
              <span className="material-symbols-outlined">home</span>
            </button>

            <button
              onClick={() => handleClick('Buscar')}
              className="text-white px-3 py-1.5 rounded-lg text-sm transition-all 
                         hover:text-xl"
            >
              <span className="material-symbols-outlined">search</span>
            </button>

            <button
              onClick={() => handleClick('Perfil')}
              className="text-white px-3 py-1.5 rounded-lg text-sm transition-all 
                         hover:text-xl"
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>

            {/* Desabilitado */}
            <button
              disabled
              className="text-white/50 px-3 py-1.5 rounded-lg text-sm cursor-not-allowed"
            >
              <span className="material-symbols-outlined">block</span>
            </button>
          </Nav>
        </Navbar.Collapse>
        <ThemeToggle />
      </Container>
    </Navbar>
  );
}
