import { LockKeyhole, ArrowRight } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout';
import { BackLink } from '@/components/ui/BackLink';
import { Link } from '@inertiajs/react';

export default function AccessDeniedPage(
   { status, message }: 
    { status: number; message?: string }
) {

  return (
    <AuthLayout headTitle='No encontrado | Proposite'>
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
                                Contenido no encontrado
                            </h1>
                        </div>
                        
                        <p className="mx-auto max-w-xl text-foreground">
                            {message}
                        </p>

                        <p className="mx-auto max-w-xl text-neutral-foreground text-sm">
                            Es posible que lo que buscabas fuese eliminado, un perfil baneado o una {' '} 
                            página que requiere haber iniciado sesión.
                        </p>
                    </div>

                    <div className='grid md:grid-cols-3 gap-6'>
                        <div className='flex flex-col justify-between bg-white rounded-xl border border-border p-4 space-y-2'>
                            <div className='space-y-2'>
                                <h2 className='font-semibold text-base'>¿No tienes cuenta aún?</h2>
                                <p className='text-sm'>Crea una y comienza a medir tu progreso en compañía</p>
                            </div>
                            <Link
                                href={route('register')}  
                                className='flex w-full justify-end items-center gap-2 text-sm font-semibold
                                text-tertiary-foreground hover:underline underline-offset-4'
                            >
                                Regístrate <ArrowRight className='size-4' />
                            </Link>
                        </div>

                        <div className='flex flex-col justify-between bg-white rounded-xl border border-border p-4 space-y-2'>
                            <div className='space-y-2'>
                                <h2 className='font-semibold text-base'>¿Ya te registraste?</h2>
                                <p className='text-sm'>Continúa donde lo dejaste</p>
                            </div>
                            
                            <Link
                            href={route('login')} 
                            className='flex w-full justify-end items-center gap-2 text-sm font-semibold 
                            text-tertiary-foreground hover:underline underline-offset-4'>
                                Inicia sesión aquí <ArrowRight className='size-4' />
                            </Link>
                        </div>

                        <div className='flex flex-col justify-between bg-white rounded-xl border border-border p-4 space-y-2'>
                            <div className='space-y-2'>
                                <h2 className='font-semibold text-base'>¿Tienes algún problema?</h2>
                                <p className='text-sm'>Estamos aquí para resolverlo, responderemos lo antes posible</p>
                            </div>
                            <a
                                target='_blank'
                                href='mailto:info@proposite.es'
                                className='flex w-full justify-end items-center gap-2 text-sm font-semibold 
                                text-tertiary-foreground hover:underline underline-offset-4'
                            >
                                Contacta <ArrowRight className='size-4' />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </AuthLayout>
  )
}
