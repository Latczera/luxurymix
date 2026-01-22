export interface NavItem {
  label: string;
  path: string;
}

export interface Product {
  id: string;
  title: string;
  category: 'Yacht' | 'Speedboat' | 'JetSki';
  price?: string; // Often "Price on Request" for luxury
  image: string;
  description: string;
  specs: {
    length?: string;
    capacity?: string;
    speed?: string;
    year?: string;
  };
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string; // e.g., "Proprietário de Azimut 60"
  quote: string;
  image?: string;
}

export interface SalesRep {
  name: string;
  role: string;
  phone: string;
  image: string;
  whatsappLink: string;
}