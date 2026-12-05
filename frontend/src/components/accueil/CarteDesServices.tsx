import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { ServiceView } from '../../api/types';
import { estFerme } from './CarteService';
import { nomService } from '../../i18n/nomService';

const EMPLACEMENT_DEMO: L.LatLngExpression = [34.0209, -6.8416];
const ICONE_BUREAU = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface Props {
  services: ServiceView[];
  surChoisir: (id: number) => void;
  className?: string;
}

export default function CarteDesServices({ services, surChoisir, className = '' }: Props) {
  const elementCarte = useRef<HTMLDivElement>(null);
  const marqueur = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!elementCarte.current) return;
    const carte = L.map(elementCarte.current, { scrollWheelZoom: false }).setView(EMPLACEMENT_DEMO, 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(carte);
    marqueur.current = L.marker(EMPLACEMENT_DEMO, { icon: ICONE_BUREAU }).addTo(carte);
    return () => {
      carte.remove();
      marqueur.current = null;
    };
  }, []);

  useEffect(() => {
    if (!marqueur.current) return;
    const contenu = document.createElement('div');
    const titre = document.createElement('strong');
    titre.textContent = 'Services disponibles';
    contenu.append(titre);

    const liste = document.createElement('div');
    liste.className = 'mt-2 grid gap-2';
    services.forEach((service) => {
      const bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.disabled = estFerme(service);
      bouton.className = 'rounded-lg border border-gray-200 px-3 py-2 text-start font-semibold disabled:cursor-not-allowed disabled:opacity-50';
      bouton.textContent = nomService(service.nom);
      bouton.addEventListener('click', () => surChoisir(service.id));
      liste.append(bouton);
    });
    contenu.append(liste);

    marqueur.current.bindPopup(contenu, { minWidth: 240, maxWidth: 300 });
  }, [services, surChoisir]);

  return (
    <div
      className={`relative aspect-[6/5] w-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200 ${className}`}
    >
      <div ref={elementCarte} className="absolute inset-0 z-0" role="region" aria-label="Carte OpenStreetMap" />
    </div>
  );
}
