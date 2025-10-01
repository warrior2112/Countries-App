import { Country } from '@/types/country';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useCountriesStore } from '@/store/useCountriesStore';
import Image from 'next/image';

interface CountryCardProps {
  country: Country;
  onClick: () => void;
}

export default function CountryCard({ country, onClick }: CountryCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useCountriesStore();
  const favorite = isFavorite(country.cca3);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    favorite ? removeFavorite(country.cca3) : addFavorite(country.cca3);
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="relative w-full h-40 mb-3">
          <Image
            src={country.flags.png}
            alt={`Bandera de ${country.name.common}`}
            fill
            className="object-cover rounded-md"
          />
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg">{country.name.common}</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleFavorite}
              className={favorite ? 'text-red-500' : ''}
            >
              <Heart className={favorite ? 'fill-current' : ''} />
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            📍 {country.region}
          </p>
          <p className="text-sm">
            👥 {country.population.toLocaleString()}
          </p>
          {country.capital && (
            <p className="text-sm">
              🏛️ {country.capital[0]}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}