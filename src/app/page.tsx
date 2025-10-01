'use client';

import { useState, useEffect, useMemo } from 'react';
import { Country } from '@/types/country';
import CountryCard from '@/components/CountryCard';
import CountryModal from '@/components/CountryModal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Home() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  
  // Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [minPopulation, setMinPopulation] = useState('');
  const [maxPopulation, setMaxPopulation] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'population' | 'none'>('none');

  // Fetch países
  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,population,capital')
      .then(res => res.json())
      .then(data => {
        setCountries(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching countries:', error);
        setLoading(false);
      });
  }, []);

  // Obtener regiones únicas
  const regions = useMemo(() => {
    const uniqueRegions = [...new Set(countries.map(c => c.region))].filter(Boolean);
    return uniqueRegions.sort();
  }, [countries]);

  // Filtrar y ordenar países
  const filteredCountries = useMemo(() => {
    let filtered = countries;

    // Búsqueda por nombre
    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por región
    if (selectedRegion && selectedRegion !== 'all') {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    // Filtro por población mínima
    if (minPopulation) {
      const min = parseInt(minPopulation);
      filtered = filtered.filter(country => country.population >= min);
    }

    // Filtro por población máxima
    if (maxPopulation) {
      const max = parseInt(maxPopulation);
      filtered = filtered.filter(country => country.population <= max);
    }

    // Ordenamiento
    if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => 
        a.name.common.localeCompare(b.name.common)
      );
    } else if (sortBy === 'population') {
      filtered = [...filtered].sort((a, b) => b.population - a.population);
    }

    return filtered;
  }, [countries, searchTerm, selectedRegion, minPopulation, maxPopulation, sortBy]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-lg">Cargando países...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Explora Países del Mundo</h1>
        <p className="text-muted-foreground">
          Descubre información sobre {countries.length} países
        </p>
      </div>

      {/* Filtros */}
      <div className="space-y-4 bg-card p-6 rounded-lg border">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Filtros y Búsqueda</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Búsqueda */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar país..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filtro por región */}
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar región" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las regiones</SelectItem>
              {regions.map(region => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Población mínima */}
          <Input
            type="number"
            placeholder="Población mínima"
            value={minPopulation}
            onChange={(e) => setMinPopulation(e.target.value)}
          />

          {/* Población máxima */}
          <Input
            type="number"
            placeholder="Población máxima"
            value={maxPopulation}
            onChange={(e) => setMaxPopulation(e.target.value)}
          />
        </div>

        {/* Ordenamiento y reset */}
        <div className="flex flex-wrap gap-4 items-center">
          <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin ordenar</SelectItem>
              <SelectItem value="name">Nombre (A-Z)</SelectItem>
              <SelectItem value="population">Población (Mayor-Menor)</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setSelectedRegion('all');
              setMinPopulation('');
              setMaxPopulation('');
              setSortBy('none');
            }}
          >
            Limpiar filtros
          </Button>

          <div className="ml-auto text-sm text-muted-foreground">
            {filteredCountries.length} resultado{filteredCountries.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Grid de países */}
      {filteredCountries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground">
            No se encontraron países con los filtros seleccionados
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
              onClick={() => setSelectedCountry(country)}
            />
          ))}
        </div>
      )}

      {/* Modal de detalles */}
      <CountryModal
        country={selectedCountry}
        open={!!selectedCountry}
        onClose={() => setSelectedCountry(null)}
      />
    </div>
  );
}