import { LockKeyhole } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout';
import { BackLink } from '@/components/ui/BackLink';

export default function AccessDeniedPage(
    { status, message }: 
    { status: number; message?: string }
) {

  return (
    <AuthLayout headTitle='Acceso restringido | Proposite'>
        
        <div className="mx-auto lg:w-7xl w-full px-5 py-8 space-y-6">

            <BackLink routeName="welcome">Volver atrás</BackLink>

            <section className="flex flex-col flex-1 w-full lg:max-w-[80%] mx-auto 
            items-center rounded-2xl bg-error px-6 py-8 lg:p-10">
                
                <div className="flex flex-col gap-8 w-full text-center items-center">

                    <div className="flex size-17 items-center justify-center rounded-3xl 
                    bg-white text-error-foreground shadow-sm ring-1 ring-border/70">
                        <LockKeyhole className="size-7" strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    
                    <div className='flex flex-col items-center gap-4'>
                        <div>
                            <p className="inline-flex items-center gap-2 font-bold uppercase 
                            tracking-[0.16em] text-error-foreground/70">
                                {status}
                            </p>
                            <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-error-foreground">
                                Acceso restringido
                            </h1>
                        </div>
                        
                        <p className="mx-auto max-w-xl text-foreground">
                            {message}
                        </p>

                        <p className="mx-auto max-w-xl text-neutral-foreground text-sm">
                            Esta acción no está disponible para tu perfil. Si crees que es un error, {' '} 
                            vuelve al inicio e inténtalo de nuevo.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    </AuthLayout>
  )
}
