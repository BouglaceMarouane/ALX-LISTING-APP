// Card component props interface
export interface CardProps {
  title: string;
  description?: string;
  image?: string;
  price?: string;
  location?: string;
  rating?: number;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

// Button component props interface
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

// Property listing interface (for future use)
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  rating: number;
  image: string;
  images: string[];
  amenities: string[];
  host: {
    name: string;
    avatar: string;
  };
  availability: {
    checkIn: string;
    checkOut: string;
  };
}
