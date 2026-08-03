import { Loader2 } from 'lucide-react';

const SIZES = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-9 w-9' };

const Spinner = ({ size = 'md', className = '' }) => (
  <Loader2 className={`animate-spin text-accent-to ${SIZES[size]} ${className}`} />
);

export default Spinner;
