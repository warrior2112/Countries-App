import { Country } from '@/types/country';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';

interface CountryModalProps {
  country: Country | null;
  open: boolean;
  onClose: () => void;
}

export default function CountryModal({ country, open, onClose }: CountryModalProps) {
  if (!country) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{country.name.official}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="relative w-full h-64">
            <Image
              src={country.flags.svg}
              alt={`Bandera de ${country.name.common}`}
              fill
              className="object-contain"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-semibold">Nombre común:</p>
              <p>{country.name.common}</p>
            </div>
            
            <div>
              <p className="font-semibold">Capital:</p>
              <p>{country.capital?.[0] || 'N/A'}</p>
            </div>
            
            <div>
              <p className="font-semibold">Región:</p>
              <p>{country.region}</p>
            </div>
            
            <div>
              <p className="font-semibold">Población:</p>
              <p>{country.population.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}