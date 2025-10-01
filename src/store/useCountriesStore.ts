import {create} from 'zustand';
import { persist } from 'zustand/middleware';
import { Country } from '@/types/country';
import { stat } from 'fs';

interface CountriesState {
    favorites: string[];
    addFavorite : (cca3: string) => void;
    removeFavorite: (cca3: string) => void;
    isFavorite: (cca: string)=> boolean;
    
}

export const useCountriesStore = create<CountriesState>()(
    persist(
        (set,get) => ({
            favorites: [],

            addFavorite: (cca3) =>
                set((state)=> ({
                    favorites:[ ...state.favorites, cca3],
                })),

            removeFavorite: (cca3) =>
                set((state) => ({
                    favorites: state.favorites.filter((fav) => fav !== cca3),
                })),
            
            isFavorite: (cca3) => get().favorites.includes(cca3),
        }),
        {
            name: 'countries-storage',
        }
    )
)