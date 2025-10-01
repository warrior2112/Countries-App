import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function Navbar(){
    return(
        <nav className="border-b">
            <div className="container mx-auto px-4 py-4 flex justify-between items center">
                <Link href="/" className ="text-2xl font-bold">
                    🌍 Countries App
                </Link>
                <Link href="/favorites">
                    <Button variant="outline">
                        <Heart className="mr-2 h-4 w-4" />
                        Favoritos
                    </Button>
                </Link>
            </div>
        </nav>
    );
}