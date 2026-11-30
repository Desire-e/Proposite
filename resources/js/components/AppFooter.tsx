import { ArrowUpRight } from "lucide-react"
import { Link, usePage } from '@inertiajs/react';
import AppLogo from "./AppLogo";

import { type SharedData } from '@/types';

export function AppFooter() {

    const page = usePage<SharedData>();
    const { auth } = page.props;
    const user = auth?.user ?? null;

    const exploraItems = user 
    ? [
        { title:'Foro de opositores', url: '/foro' },
        { title:'Temario de la oposición', url: '/temario' },
        { title:'Tests disponibles', url: '/tests' }
    ]
    : [
        { title:'Cómo funciona', url: '/#como-funciona' },
        { title:'Cómo empezar', url: '/#como-empezar' }
    ]


    return (
    <footer className="border-t border-tertiary-foreground/40 bg-tertiary-foreground text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
            <div>
                <AppLogo lightMode={false} />
            
                <p className="mt-4 max-w-xs text-sm leading-6 text-tertiary">
                    La comunidad que convierte el esfuerzo de opositar en un camino compartido.
                </p>

                <Link
                    className="mt-5 inline-block text-sm text-secondary transition hover:text-white" 
                    href="mailto:info@proposite.es"
                >
                    info@proposite.es
                </Link>
            </div>

            <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                    Explora
                </h2>
                <div className="mt-4 flex flex-col items-start gap-3 text-sm text-tertiary">
                    {exploraItems.map((item)=>(
                        <Link className="inline-flex items-top gap-1 hover:text-white" href={item.url}>
                            {item.title} <ArrowUpRight size={10} />
                        </Link>                        
                    ))}

                    {/* <Link className="inline-flex items-top gap-1 hover:text-white" href="#como-empezar">
                        Cómo empezar <ArrowUpRight size={10} />
                    </Link> */}
                </div>
            </div>

            <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                    Proposite
                </h2>
                
                <div className="mt-4 flex flex-col gap-3 text-sm text-[color:var(--tertiary)]">
                    <Link className="inline-flex items-top gap-1 hover:text-white" href={route('privacidad')}>
                        Política de privacidad <ArrowUpRight size={10} />
                    </Link>
                    <Link className="inline-flex items-top gap-1 hover:text-white" href={route('terminos')}>
                        Términos y condiciones <ArrowUpRight size={10} />
                    </Link>
                </div>
            </div>
        </div>
        
        <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-secondary/20 
        px-5 py-5 text-xs text-secondary sm:flex-row sm:items-center sm:justify-between lg:px-10">
            <span>&copy; 2026 Proposite</span>
            <span>Tu plaza empieza aquí.</span>
        </div>
    </footer>
  )
}