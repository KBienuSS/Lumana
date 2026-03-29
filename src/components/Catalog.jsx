import { useState } from 'react';
import SectionHeader from './SectionHeader';
import ProductCard from './ProductCard';
import './Catalog.css';

const FILTERS = ['Wszystkie', 'Fotografia', 'Dekoracje', 'Efekty specjalne', 'Rekwizyty'];

const PRODUCTS = [
  {
    id: '01',
    title: 'Londyńska Budka Telefoniczna',
    desc: 'Kultowy brytyjski akcent — idealne tło do zdjęć lub oryginalna Audio Guestbook dla Twoich gości.',
    img: '1.jpg',
    featured: true,
  },
  {
    id: '02',
    title: 'FotoBox',
    desc: 'Nowoczesna fotobudka z nielimitowanymi wydrukami i eleganckimi rekwizytami.',
    img: '2.jpg',
  },
  {
    id: '03',
    title: 'Neony',
    desc: 'Personalizowane napisy świetlne, które nadadzą unikalnego charakteru każdemu wydarzeniu.',
    img: '3.jpg',
  },
  {
    id: '04',
    title: 'Ciężki Dym',
    desc: 'Profesjonalne maszyny na suchy lód — magiczna atmosfera podczas pierwszego tańca.',
    img: '4.jpg',
  },
  {
    id: '05',
    title: 'Ścianka Polaroid',
    desc: 'Drewniana ramka retro boho — pamiątkowa galeria dla gości na plenerze lub sali.',
    img: '5.jpg',
  },
  {
    id: '06',
    title: 'Wytwornica Baniek',
    desc: 'Tysiące mieniących się baniek — idealna ozdoba wyjścia, sesji zdjęciowej i zabawy dla dzieci.',
    img: '6.jpg',
  },
  {
    id: '07',
    title: 'Lustro Dekoracyjne',
    desc: 'Złote lustro glamour — elegancka tablica powitalna lub personalizowany plan stołów.',
    img: '7.jpg',
  },
  {
    id: '08',
    title: 'Manekin Ślubny',
    desc: 'Elegancki ekspozytor na suknię — niezastąpiony podczas przygotowań i sesji fotograficznych.',
    img: '8.jpg',
  },
];

export default function Catalog() {
  const [activeFilter, setActiveFilter] = useState('Wszystkie');

  return (
    <section>
      <SectionHeader
        tag="Nasza oferta"
        titleHtml="Wyselekcjonowany <em>Katalog</em>"
      />

      <div className="catalog">
        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i % 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
