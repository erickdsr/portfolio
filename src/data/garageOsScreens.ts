import garageOsCategorias from '../assets/garageos/Tela_Categorias.png';

type PreviewScreen = {
  label: string;
  src: string;
  alt: string;
  description: string;
};

export const garageOsPreviewScreens: PreviewScreen[] = [
  {
    label: 'Categorias',
    src: garageOsCategorias,
    alt: 'Tela de categorias do sistema GarageOS',
    description: 'Organização do catálogo para manter produtos segmentados e fáceis de localizar.',
  },
];
