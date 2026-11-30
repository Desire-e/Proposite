import AppLayout from '@/layouts/AppLayout'
import { FileText } from 'lucide-react'
import type { ReactNode } from 'react'

const sections = [
  { id: 'acuerdo', title: 'Acuerdo con los términos' },
  { id: 'servicios', title: '1. Nuestros servicios' },
  { id: 'propiedad', title: '2. Propiedad intelectual' },
  { id: 'declaraciones', title: '3. Declaraciones del usuario' },
  { id: 'registro', title: '4. Registro de usuario' },
  { id: 'prohibidas', title: '5. Actividades prohibidas' },
  { id: 'contribuciones', title: '6. Contribuciones de usuarios' },
  { id: 'licencia', title: '7. Licencia de contribuciones' },
  { id: 'terceros', title: '8. Sitios y contenido de terceros' },
  { id: 'gestion', title: '9. Gestión de los servicios' },
  { id: 'privacidad', title: '10. Política de privacidad' },
  { id: 'vigencia', title: '11. Vigencia y terminación' },
  { id: 'modificaciones', title: '12. Modificaciones e interrupciones' },
  { id: 'ley', title: '13. Ley aplicable' },
  { id: 'conflictos', title: '14. Resolución de conflictos' },
  { id: 'correcciones', title: '15. Correcciones' },
  { id: 'garantias', title: '16. Exención de garantías' },
  { id: 'responsabilidad', title: '17. Limitación de responsabilidad' },
  { id: 'indemnizacion', title: '18. Indemnización' },
  { id: 'datos', title: '19. Datos de usuario' },
  { id: 'comunicaciones', title: '20. Comunicaciones electrónicas' },
  { id: 'varios', title: '21. Varios' },
  { id: 'contacto', title: '22. Contacto' },
]

const linkClass =
  'font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary'
const listClass = 'mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-secondary'
const h3Class = 'mt-5 font-heading text-lg font-bold text-foreground'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-heading text-2xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export default function TermsIndex() {
  return (
    <AppLayout headTitle='Términos y condiciones | Proposite'>

        <div className="mx-auto w-full max-w-6xl px-4 py-6 flex flex-col gap-5">

            <section className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                            <FileText className="size-4" aria-hidden="true" />
                            Información legal
                        </p>

                        <h1 className="font-heading text-4xl font-bold text-foreground sm:text-5xl">
                            Términos y condiciones
                        </h1>
                    </div>
                </div>

                <div className="mt-7 flex flex-col flex-wrap gap-x-5 gap-y-2 border-t border-primary/10 pt-5 text-xs font-medium text-tertiary-foreground">
                    <span>Última actualización: 29 de noviembre de 2026</span>
                    <div className='text-xs text-foreground'>
                        <span>Esta política de privacidad fue creada usando el {' '}
                            <a
                                className={linkClass}
                                href="https://termly.io/products/privacy-policy-generator/"
                                target="_blank"
                                rel="noopener external"
                            >
                                Privacy Policy Generator
                            </a>{' '}
                            de Termly
                        </span>
                    </div>
                </div>
            </section>


            <div className="mt-8 grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
            <aside className="rounded-2xl border border-border bg-background p-5 lg:sticky lg:top-24">
                <h2 className="font-heading text-lg font-bold">En esta página</h2>

                <nav
                aria-label="Secciones de los términos"
                className="mt-4 flex flex-col gap-1.5"
                >
                {sections.map((section) => (
                    <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-lg px-3 py-2 text-sm leading-5 text-neutral-foreground transition hover:bg-tertiary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                    {section.title}
                    </a>
                ))}
                </nav>
            </aside>

            <article className="min-w-0 rounded-2xl border border-border bg-background p-5 sm:p-8 lg:p-10">
                

                <div className="flex flex-col gap-9 text-sm leading-7 text-neutral-foreground sm:text-[15px]">
                    <Section id="acuerdo" title="Acuerdo con nuestros términos legales">
                    <p className="mt-3">
                        Somos Proposite («Compañía», «nosotros», «nos» o «nuestro»), una empresa registrada en España,
                        con domicilio en Nombre calle, 000, planta 0º, puerta 00, Almería, Almería 00000.
                    </p>
                    <p className="mt-3">
                        Operamos el sitio web{' '}
                        <a href="/" className={linkClass}>https://proposite.es</a> (el «Sitio»), así
                        como cualquier otro producto y servicio relacionado que haga referencia o enlace a estos
                        términos legales (los «Términos Legales») (conjuntamente, los «Servicios»).
                    </p>
                    <p className="mt-3">
                        Puedes contactar con nosotros por teléfono en el +34 000 00 00 00, por correo electrónico en{' '}
                        <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>, o por correo
                        postal en Nombre calle, 000, planta 0º, puerta 00, Almería, Almería 00000, España.
                    </p>
                    <p className="mt-3">
                        Estos Términos Legales constituyen un acuerdo jurídicamente vinculante celebrado entre tú, ya
                        sea a título personal o en nombre de una entidad («tú»), y Proposite, en relación con tu
                        acceso y uso de los Servicios. Aceptas que, al acceder a los Servicios, has leído, entendido y
                        aceptado quedar vinculado por todos estos Términos Legales. SI NO ESTÁS DE ACUERDO CON TODOS
                        ESTOS TÉRMINOS LEGALES, TIENES EXPRESAMENTE PROHIBIDO USAR LOS SERVICIOS Y DEBES DEJAR DE
                        UTILIZARLOS DE INMEDIATO.
                    </p>
                    <p className="mt-3">
                        Los términos y condiciones suplementarios o los documentos que puedan publicarse en los
                        Servicios de vez en cuando quedan expresamente incorporados aquí por referencia. Nos
                        reservamos el derecho, a nuestra entera discreción, de realizar cambios o modificaciones en
                        estos Términos Legales en cualquier momento y por cualquier motivo. Te avisaremos de cualquier
                        cambio actualizando la fecha de «Última actualización» de estos Términos Legales, y renuncias
                        a cualquier derecho a recibir un aviso específico de cada cambio. Es tu responsabilidad
                        revisar periódicamente estos Términos Legales para estar al tanto de las actualizaciones.
                        Quedarás sujeto a los cambios de cualquier versión revisada de los Términos Legales, y se
                        considerará que los conoces y los aceptas, por tu uso continuado de los Servicios tras la
                        fecha de su publicación.
                    </p>
                    <p className="mt-3">
                        Todos los usuarios que sean menores de edad en la jurisdicción en la que residen (por lo
                        general, menores de 18 años) deben contar con el permiso de sus padres o tutores, y estar
                        directamente supervisados por ellos, para usar los Servicios. Si eres menor, debes pedir a tu
                        padre, madre o tutor que lea y acepte estos Términos Legales antes de usar los Servicios.
                    </p>
                    <p className="mt-3">
                        Te recomendamos que imprimas una copia de estos Términos Legales para tus archivos.
                    </p>
                    </Section>

                    <Section id="servicios" title="1. Nuestros servicios">
                    <p className="mt-3">
                        La información que se ofrece al usar los Servicios no está destinada a su distribución ni uso
                        por parte de ninguna persona o entidad en ninguna jurisdicción o país donde dicha distribución
                        o uso sea contrario a la ley o la normativa, o nos someta a algún requisito de registro en
                        esa jurisdicción o país. En consecuencia, las personas que decidan acceder a los Servicios
                        desde otros lugares lo hacen por iniciativa propia y son las únicas responsables de cumplir
                        las leyes locales, si y en la medida en que estas sean aplicables.
                    </p>
                    </Section>

                    <Section id="propiedad" title="2. Derechos de propiedad intelectual">
                    <h3 className={h3Class}>Nuestra propiedad intelectual</h3>
                    <p className="mt-3">
                        Somos propietarios o licenciatarios de todos los derechos de propiedad intelectual de nuestros
                        Servicios, incluidos todo el código fuente, las bases de datos, la funcionalidad, el software,
                        los diseños del sitio web, el audio, el vídeo, el texto, las fotografías y los gráficos de los
                        Servicios (conjuntamente, el «Contenido»), así como las marcas, marcas de servicio y
                        logotipos que contienen (las «Marcas»).
                    </p>
                    <p className="mt-3">
                        Nuestro Contenido y nuestras Marcas están protegidos por las leyes de derechos de autor y de
                        marcas (y otros derechos de propiedad intelectual y leyes de competencia desleal) y por
                        tratados de todo el mundo.
                    </p>
                    <p className="mt-3">
                        El Contenido y las Marcas se ofrecen en o a través de los Servicios «TAL CUAL» únicamente para
                        tu uso personal y no comercial o para fines empresariales internos.
                    </p>

                    <h3 className={h3Class}>Tu uso de nuestros Servicios</h3>
                    <p className="mt-3">
                        Siempre que cumplas estos Términos Legales, incluida la sección{' '}
                        <a href="#prohibidas" className={linkClass}>«Actividades prohibidas»</a> más abajo, te
                        concedemos una licencia no exclusiva, intransferible y revocable para:
                    </p>
                    <ul className={listClass}>
                        <li>acceder a los Servicios; y</li>
                        <li>descargar o imprimir una copia de cualquier parte del Contenido al que hayas accedido correctamente,</li>
                    </ul>
                    <p className="mt-3">
                        únicamente para tu uso personal y no comercial o para fines empresariales internos.
                    </p>
                    <p className="mt-3">
                        Salvo lo dispuesto en esta sección o en otra parte de nuestros Términos Legales, ninguna parte
                        de los Servicios ni ningún Contenido o Marcas pueden copiarse, reproducirse, agregarse,
                        republicarse, cargarse, publicarse, mostrarse públicamente, codificarse, traducirse,
                        transmitirse, distribuirse, venderse, licenciarse ni explotarse de otro modo con ningún fin
                        comercial, sin nuestro permiso previo y expreso por escrito.
                    </p>
                    <p className="mt-3">
                        Si deseas hacer cualquier uso de los Servicios, el Contenido o las Marcas distinto del
                        establecido en esta sección o en otra parte de nuestros Términos Legales, dirige tu solicitud
                        a: <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>. Si alguna
                        vez te concedemos permiso para publicar, reproducir o mostrar públicamente cualquier parte de
                        nuestros Servicios o Contenido, deberás identificarnos como propietarios o licenciantes de los
                        Servicios, el Contenido o las Marcas, y asegurarte de que cualquier aviso de derechos de autor
                        o de propiedad aparezca o sea visible al publicar, reproducir o mostrar nuestro Contenido.
                    </p>
                    <p className="mt-3">
                        Nos reservamos todos los derechos que no se te concedan expresamente sobre los Servicios, el
                        Contenido y las Marcas.
                    </p>
                    <p className="mt-3">
                        Cualquier incumplimiento de estos Derechos de Propiedad Intelectual constituirá un
                        incumplimiento material de nuestros Términos Legales y tu derecho a usar nuestros Servicios
                        terminará de inmediato.
                    </p>

                    <h3 className={h3Class}>Tus envíos y contribuciones</h3>
                    <p className="mt-3">
                        Revisa esta sección y la sección{' '}
                        <a href="#prohibidas" className={linkClass}>«Actividades prohibidas»</a> con atención antes de
                        usar nuestros Servicios, para comprender (a) los derechos que nos otorgas y (b) las
                        obligaciones que tienes al publicar o subir cualquier contenido a través de los Servicios.
                    </p>
                    <p className="mt-3">
                        <strong className="text-foreground">Envíos:</strong> al enviarnos directamente cualquier
                        pregunta, comentario, sugerencia, idea, opinión u otra información sobre los Servicios
                        («Envíos»), aceptas cedernos todos los derechos de propiedad intelectual sobre dicho Envío.
                        Aceptas que seremos propietarios de ese Envío y tendremos derecho a su uso y difusión sin
                        restricciones para cualquier fin lícito, comercial o de otro tipo, sin reconocimiento ni
                        compensación alguna para ti.
                    </p>
                    <p className="mt-3">
                        <strong className="text-foreground">Contribuciones:</strong> los Servicios pueden invitarte a
                        chatear, contribuir o participar en blogs, tablones de mensajes, foros en línea y otras
                        funcionalidades en las que puedas crear, enviar, publicar, mostrar, transmitir, difundir,
                        distribuir o emitir contenido y materiales hacia nosotros o a través de los Servicios,
                        incluidos, entre otros, texto, escritos, vídeo, audio, fotografías, música, gráficos,
                        comentarios, reseñas, sugerencias de valoración, información personal u otro material
                        («Contribuciones»). Cualquier Envío que se publique públicamente también se tratará como una
                        Contribución.
                    </p>
                    <p className="mt-3">
                        Entiendes que otros usuarios de los Servicios, y posiblemente sitios web de terceros, podrán
                        ver las Contribuciones.
                    </p>
                    <p className="mt-3">
                        <strong className="text-foreground">
                        Cuando publicas Contribuciones, nos concedes una licencia (incluido el uso de tu nombre,
                        marcas y logotipos):
                        </strong>{' '}
                        al publicar cualquier Contribución, nos concedes un derecho y una licencia sin restricciones,
                        ilimitados, irrevocables, perpetuos, no exclusivos, transferibles, libres de regalías,
                        totalmente pagados y de alcance mundial para usar, copiar, reproducir, distribuir, vender,
                        revender, publicar, difundir, cambiar el título, almacenar, ejecutar públicamente, mostrar
                        públicamente, reformatear, traducir, extraer (total o parcialmente) y explotar tus
                        Contribuciones (incluidos, sin limitación, tu imagen, nombre y voz) para cualquier fin,
                        comercial, publicitario o de otro tipo, para preparar obras derivadas de tus Contribuciones o
                        incorporarlas a otras obras, y para sublicenciar las licencias concedidas en esta sección.
                        Nuestro uso y distribución pueden producirse en cualquier formato y a través de cualquier
                        canal de comunicación.
                    </p>
                    <p className="mt-3">
                        Esta licencia incluye el uso de tu nombre, el nombre de tu empresa y el de tu franquicia,
                        según corresponda, y de cualquiera de las marcas, marcas de servicio, nombres comerciales,
                        logotipos e imágenes personales y comerciales que facilites.
                    </p>
                    <p className="mt-3">
                        <strong className="text-foreground">Eres responsable de lo que publicas o subes:</strong> al
                        enviarnos Envíos y/o publicar Contribuciones a través de cualquier parte de los Servicios, o
                        al hacer accesibles las Contribuciones a través de los Servicios vinculando tu cuenta a
                        cualquiera de tus cuentas de redes sociales, tú:
                    </p>
                    <ul className={listClass}>
                        <li>
                        confirmas que has leído y aceptas nuestra sección «Actividades prohibidas» y que no
                        publicarás, enviarás, difundirás, subirás ni transmitirás a través de los Servicios ningún
                        Envío ni publicarás ninguna Contribución que sea ilegal, acosadora, de odio, dañina,
                        difamatoria, obscena, intimidatoria, abusiva, discriminatoria, amenazante para cualquier
                        persona o grupo, sexualmente explícita, falsa, inexacta, engañosa o fraudulenta;
                        </li>
                        <li>
                        en la medida permitida por la ley aplicable, renuncias a todos los derechos morales sobre
                        cualquier Envío y/o Contribución;
                        </li>
                        <li>
                        garantizas que cualquier Envío y/o Contribución es original tuyo, o que cuentas con los
                        derechos y licencias necesarios para enviarlos, y que tienes plena autoridad para
                        concedernos los derechos mencionados en relación con tus Envíos y/o Contribuciones; y
                        </li>
                        <li>
                        garantizas y declaras que tus Envíos y/o Contribuciones no constituyen información
                        confidencial.
                        </li>
                    </ul>
                    <p className="mt-3">
                        Eres el único responsable de tus Envíos y/o Contribuciones y aceptas expresamente
                        reembolsarnos cualquier pérdida que podamos sufrir como consecuencia de tu incumplimiento de
                        (a) esta sección, (b) los derechos de propiedad intelectual de cualquier tercero o (c) la ley
                        aplicable.
                    </p>
                    <p className="mt-3">
                        <strong className="text-foreground">Podemos eliminar o editar tu Contenido:</strong> aunque no
                        tenemos obligación de supervisar las Contribuciones, tendremos derecho a eliminar o editar
                        cualquier Contribución en cualquier momento y sin previo aviso si, en nuestra opinión
                        razonable, la consideramos dañina o contraria a estos Términos Legales. Si eliminamos o
                        editamos alguna Contribución, también podremos suspender o desactivar tu cuenta y denunciarte
                        ante las autoridades.
                    </p>
                    </Section>

                    <Section id="declaraciones" title="3. Declaraciones del usuario">
                    <p className="mt-3">
                        Al utilizar los Servicios, declaras y garantizas que: (1) toda la información de registro que
                        envíes será veraz, exacta, actual y completa; (2) mantendrás la exactitud de dicha
                        información y la actualizarás con prontitud cuando sea necesario; (3) tienes capacidad legal y
                        aceptas cumplir estos Términos Legales; (4) no eres menor de edad en la jurisdicción en la que
                        resides o, si lo eres, has recibido permiso de tus padres para usar los Servicios; (5) no
                        accederás a los Servicios por medios automatizados o no humanos, ya sea mediante un bot, un
                        script o de otro modo; (6) no usarás los Servicios con ningún fin ilegal o no autorizado; y
                        (7) tu uso de los Servicios no infringirá ninguna ley ni reglamento aplicable.
                    </p>
                    <p className="mt-3">
                        Si proporcionas información falsa, inexacta, desactualizada o incompleta, tenemos derecho a
                        suspender o cancelar tu cuenta y a rechazar cualquier uso actual o futuro de los Servicios (o
                        de cualquier parte de ellos).
                    </p>
                    </Section>

                    <Section id="registro" title="4. Registro de usuario">
                    <p className="mt-3">
                        Puede que se te exija registrarte para usar los Servicios. Aceptas mantener la
                        confidencialidad de tu contraseña y serás responsable de todo uso de tu cuenta y contraseña.
                        Nos reservamos el derecho de eliminar, reclamar o cambiar un nombre de usuario que elijas si,
                        a nuestra entera discreción, determinamos que es inapropiado, obsceno o censurable de algún
                        modo.
                    </p>
                    </Section>

                    <Section id="prohibidas" title="5. Actividades prohibidas">
                    <p className="mt-3">
                        No puedes acceder a los Servicios ni usarlos con ningún fin distinto de aquel para el que los
                        ponemos a disposición. Los Servicios no pueden utilizarse en relación con ninguna actividad
                        comercial, salvo las que nosotros apoyemos o aprobemos específicamente.
                    </p>
                    <p className="mt-3">Como usuario de los Servicios, aceptas no:</p>
                    <ul className={listClass}>
                        <li>Recuperar sistemáticamente datos u otro contenido de los Servicios para crear o compilar, directa o indirectamente, una colección, compilación, base de datos o directorio sin nuestro permiso por escrito.</li>
                        <li>Engañar, defraudar o confundir a nosotros y a otros usuarios, especialmente en cualquier intento de obtener información sensible de una cuenta, como las contraseñas de usuario.</li>
                        <li>Eludir, desactivar o interferir de algún otro modo con las funciones de seguridad de los Servicios, incluidas las que impiden o restringen el uso o la copia de cualquier Contenido o hacen cumplir limitaciones de uso de los Servicios y/o del Contenido que incluyen.</li>
                        <li>Menospreciar, desacreditar o perjudicar de otro modo, en nuestra opinión, a nosotros y/o a los Servicios.</li>
                        <li>Usar cualquier información obtenida de los Servicios para acosar, abusar o dañar a otra persona.</li>
                        <li>Hacer un uso indebido de nuestros servicios de asistencia o enviar denuncias falsas de abuso o mala conducta.</li>
                        <li>Usar los Servicios de forma incompatible con cualquier ley o reglamento aplicable.</li>
                        <li>Realizar un enmarcado (framing) o un enlace no autorizado a los Servicios.</li>
                        <li>Subir o transmitir (o intentar subir o transmitir) virus, troyanos u otro material, incluido el uso excesivo de mayúsculas y el spam (publicación continua de texto repetitivo), que interfiera con el uso y disfrute ininterrumpido de los Servicios por cualquier parte, o que modifique, deteriore, altere o interfiera con el uso, las funciones, el funcionamiento o el mantenimiento de los Servicios.</li>
                        <li>Realizar cualquier uso automatizado del sistema, como usar scripts para enviar comentarios o mensajes, o usar herramientas de minería de datos, robots o herramientas similares de recopilación y extracción de datos.</li>
                        <li>Eliminar el aviso de derechos de autor u otros derechos de propiedad de cualquier Contenido.</li>
                        <li>Intentar suplantar a otro usuario o persona, o usar el nombre de usuario de otro usuario.</li>
                        <li>Subir o transmitir (o intentar subir o transmitir) cualquier material que actúe como mecanismo pasivo o activo de recopilación o transmisión de información, incluidos, sin limitación, formatos de intercambio de gráficos transparentes («gifs»), píxeles de 1×1, web bugs, cookies u otros dispositivos similares (a veces llamados «spyware» o «mecanismos pasivos de recopilación» o «pcms»).</li>
                        <li>Interferir, perturbar o crear una carga indebida sobre los Servicios o las redes o servicios conectados a ellos.</li>
                        <li>Acosar, molestar, intimidar o amenazar a cualquiera de nuestros empleados o agentes que participen en la prestación de cualquier parte de los Servicios.</li>
                        <li>Intentar eludir cualquier medida de los Servicios diseñada para impedir o restringir el acceso a los Servicios o a cualquier parte de ellos.</li>
                        <li>Copiar o adaptar el software de los Servicios, incluidos, entre otros, Flash, PHP, HTML, JavaScript u otro código.</li>
                        <li>Salvo como resultado del uso estándar de motores de búsqueda o navegadores de internet, usar, lanzar, desarrollar o distribuir cualquier sistema automatizado, incluidos, sin limitación, cualquier araña, robot, utilidad para hacer trampas, scraper o lector sin conexión que acceda a los Servicios, o usar o lanzar cualquier script u otro software no autorizado.</li>
                        <li>Usar un agente de compras para realizar compras en los Servicios.</li>
                        <li>Hacer cualquier uso no autorizado de los Servicios, incluida la recopilación de nombres de usuario y/o direcciones de correo electrónico de usuarios por medios electrónicos u otros con el fin de enviar correo no solicitado, o crear cuentas de usuario por medios automatizados o con pretextos falsos.</li>
                        <li>Usar los Servicios como parte de cualquier esfuerzo por competir con nosotros, o usar de otro modo los Servicios y/o el Contenido para cualquier actividad generadora de ingresos o empresa comercial.</li>
                        <li>Vender o transferir de otro modo tu perfil.</li>
                    </ul>
                    </Section>

                    <Section id="contribuciones" title="6. Contribuciones generadas por los usuarios">
                    <p className="mt-3">
                        Los Servicios pueden invitarte a chatear, contribuir o participar en blogs, tablones de
                        mensajes, foros en línea y otras funcionalidades, y pueden darte la oportunidad de crear,
                        enviar, publicar, mostrar, transmitir, ejecutar, difundir, distribuir o emitir contenido y
                        materiales hacia nosotros o en los Servicios, incluidos, entre otros, texto, escritos, vídeo,
                        audio, fotografías, gráficos, comentarios, sugerencias o información personal u otro material
                        (conjuntamente, «Contribuciones»). Las Contribuciones pueden ser visibles para otros usuarios
                        de los Servicios y a través de sitios web de terceros. Por ello, cualquier Contribución que
                        transmitas puede tratarse como no confidencial y no sujeta a propiedad. Cuando creas o pones a
                        disposición cualquier Contribución, declaras y garantizas que:
                    </p>
                    <ul className={listClass}>
                        <li>La creación, distribución, transmisión, exhibición pública o ejecución, y el acceso, descarga o copia de tus Contribuciones no infringen ni infringirán los derechos de propiedad, incluidos, entre otros, los derechos de autor, patentes, marcas, secretos comerciales o derechos morales de ningún tercero.</li>
                        <li>Eres el creador y propietario de tus Contribuciones, o cuentas con las licencias, derechos, consentimientos, autorizaciones y permisos necesarios para usarlas y para autorizarnos a nosotros, a los Servicios y a otros usuarios de los Servicios a usar tus Contribuciones de cualquier forma prevista por los Servicios y por estos Términos Legales.</li>
                        <li>Cuentas con el consentimiento, la autorización y/o el permiso por escrito de todas y cada una de las personas identificables que aparezcan en tus Contribuciones para usar su nombre o imagen, de modo que se puedan incluir y usar tus Contribuciones de cualquier forma prevista por los Servicios y por estos Términos Legales.</li>
                        <li>Tus Contribuciones no son falsas, inexactas ni engañosas.</li>
                        <li>Tus Contribuciones no son publicidad, material promocional, esquemas piramidales, cadenas de cartas, spam, envíos masivos ni otras formas de solicitación no solicitadas o no autorizadas.</li>
                        <li>Tus Contribuciones no son obscenas, lascivas, lujuriosas, indecentes, violentas, acosadoras, calumniosas, difamatorias ni censurables de otro modo, según determinemos.</li>
                        <li>Tus Contribuciones no ridiculizan, se burlan, desprestigian, intimidan ni maltratan a nadie.</li>
                        <li>Tus Contribuciones no se usan para acosar o amenazar (en el sentido legal de esos términos) a ninguna otra persona ni para promover la violencia contra una persona o clase de personas concreta.</li>
                        <li>Tus Contribuciones no infringen ninguna ley, reglamento o norma aplicable.</li>
                        <li>Tus Contribuciones no violan los derechos de privacidad o de publicidad de ningún tercero.</li>
                        <li>Tus Contribuciones no infringen ninguna ley aplicable relativa a la pornografía infantil, ni las leyes destinadas a proteger la salud o el bienestar de los menores.</li>
                        <li>Tus Contribuciones no incluyen comentarios ofensivos relacionados con la raza, el origen nacional, el género, la orientación sexual o la discapacidad física.</li>
                        <li>Tus Contribuciones no infringen de otro modo, ni enlazan a material que infrinja, ninguna disposición de estos Términos Legales ni ninguna ley o reglamento aplicable.</li>
                    </ul>
                    <p className="mt-3">
                        Cualquier uso de los Servicios que infrinja lo anterior incumple estos Términos Legales y
                        puede dar lugar, entre otras consecuencias, a la terminación o suspensión de tus derechos de
                        uso de los Servicios.
                    </p>
                    </Section>

                    <Section id="licencia" title="7. Licencia de contribuciones">
                    <p className="mt-3">
                        Al publicar tus Contribuciones en cualquier parte de los Servicios, nos concedes
                        automáticamente, y declaras y garantizas que tienes derecho a concedernos, un derecho y una
                        licencia sin restricciones, ilimitados, irrevocables, perpetuos, no exclusivos, transferibles,
                        libres de regalías, totalmente pagados y de alcance mundial para alojar, usar, copiar,
                        reproducir, divulgar, vender, revender, publicar, difundir, cambiar el título, archivar,
                        almacenar, guardar en caché, ejecutar públicamente, mostrar públicamente, reformatear,
                        traducir, transmitir, extraer (total o parcialmente) y distribuir dichas Contribuciones
                        (incluidas, sin limitación, tu imagen y tu voz) para cualquier fin, comercial, publicitario o
                        de otro tipo, y para preparar obras derivadas de dichas Contribuciones o incorporarlas a otras
                        obras, y para conceder y autorizar sublicencias de lo anterior. El uso y la distribución
                        pueden realizarse en cualquier formato y a través de cualquier canal.
                    </p>
                    <p className="mt-3">
                        Esta licencia se aplicará a cualquier forma, medio o tecnología conocidos ahora o desarrollados
                        en el futuro, e incluye nuestro uso de tu nombre, el nombre de tu empresa y el de tu
                        franquicia, según corresponda, así como de cualquiera de las marcas, marcas de servicio,
                        nombres comerciales, logotipos e imágenes personales y comerciales que facilites. Renuncias a
                        todos los derechos morales sobre tus Contribuciones y garantizas que, por lo demás, no se han
                        hecho valer derechos morales sobre ellas.
                    </p>
                    <p className="mt-3">
                        No reclamamos ninguna propiedad sobre tus Contribuciones. Conservas la plena propiedad de
                        todas tus Contribuciones y de cualquier derecho de propiedad intelectual u otros derechos de
                        propiedad asociados a ellas. No somos responsables de ninguna declaración o manifestación
                        incluida en tus Contribuciones y facilitada por ti en cualquier área de los Servicios. Eres el
                        único responsable de tus Contribuciones a los Servicios y aceptas expresamente eximirnos de
                        toda responsabilidad y abstenerte de emprender cualquier acción legal contra nosotros en
                        relación con tus Contribuciones.
                    </p>
                    <p className="mt-3">
                        Tenemos derecho, a nuestra entera y absoluta discreción, a (1) editar, redactar o cambiar de
                        otro modo cualquier Contribución; (2) recategorizar cualquier Contribución para ubicarla en
                        lugares más apropiados de los Servicios; y (3) preseleccionar o eliminar cualquier
                        Contribución en cualquier momento y por cualquier motivo, sin previo aviso.
                    </p>
                    </Section>

                    <Section id="terceros" title="8. Sitios web y contenido de terceros">
                    <p className="mt-3">
                        Los Servicios pueden contener (o puedes recibir a través del Sitio) enlaces a otros sitios web
                        («Sitios Web de Terceros»), así como artículos, fotografías, texto, gráficos, imágenes,
                        diseños, música, sonido, vídeo, información, aplicaciones, software y otro contenido o
                        elementos que pertenezcan a terceros o procedan de ellos («Contenido de Terceros»). Dichos
                        Sitios Web de Terceros y Contenido de Terceros no son investigados, supervisados ni
                        comprobados por nosotros en cuanto a su exactitud, idoneidad o integridad, y no somos
                        responsables de ningún Sitio Web de Terceros al que se acceda a través de los Servicios ni de
                        ningún Contenido de Terceros publicado en los Servicios, disponible a través de ellos o
                        instalado desde ellos, incluidos el contenido, la exactitud, el carácter ofensivo, las
                        opiniones, la fiabilidad, las prácticas de privacidad u otras políticas de los Sitios Web de
                        Terceros o del Contenido de Terceros. La inclusión de cualquier Sitio Web de Terceros o
                        Contenido de Terceros, el enlace a ellos o el permiso para usarlos o instalarlos no implica su
                        aprobación ni respaldo por nuestra parte.
                    </p>
                    <p className="mt-3">
                        Si decides abandonar los Servicios y acceder a Sitios Web de Terceros, o usar o instalar
                        cualquier Contenido de Terceros, lo haces bajo tu propio riesgo y debes saber que estos
                        Términos Legales dejan de regir. Debes revisar los términos y políticas aplicables, incluidas
                        las prácticas de privacidad y recopilación de datos, de cualquier sitio web al que navegues
                        desde los Servicios o de cualquier aplicación que uses o instales desde ellos. Cualquier
                        compra que realices a través de Sitios Web de Terceros se hará en otros sitios web y con otras
                        empresas, y no asumimos ninguna responsabilidad por dichas compras, que se producen
                        exclusivamente entre tú y el tercero correspondiente. Aceptas y reconoces que no respaldamos
                        los productos o servicios ofrecidos en Sitios Web de Terceros y que nos eximirás de cualquier
                        daño causado por tu compra de dichos productos o servicios. Además, nos eximirás de cualquier
                        pérdida que sufras o daño que se te cause en relación con cualquier Contenido de Terceros o
                        con cualquier contacto con Sitios Web de Terceros, o que resulte de ellos de cualquier manera.
                    </p>
                    </Section>

                    <Section id="gestion" title="9. Gestión de los servicios">
                    <p className="mt-3">
                        Nos reservamos el derecho, pero no la obligación, de: (1) supervisar los Servicios para
                        detectar infracciones de estos Términos Legales; (2) emprender las acciones legales oportunas
                        contra cualquier persona que, a nuestra entera discreción, infrinja la ley o estos Términos
                        Legales, incluida, sin limitación, la denuncia de dicho usuario ante las autoridades; (3) a
                        nuestra entera discreción y sin limitación, rechazar, restringir el acceso a, limitar la
                        disponibilidad de o desactivar, en la medida en que sea técnicamente posible, cualquiera de
                        tus Contribuciones o cualquier parte de ellas; (4) a nuestra entera discreción y sin
                        limitación, aviso ni responsabilidad, eliminar de los Servicios o desactivar de otro modo
                        todos los archivos y contenidos que sean de tamaño excesivo o que, de cualquier forma,
                        supongan una carga para nuestros sistemas; y (5) gestionar de otro modo los Servicios de una
                        forma diseñada para proteger nuestros derechos y propiedad y para facilitar el correcto
                        funcionamiento de los Servicios.
                    </p>
                    </Section>

                    <Section id="privacidad" title="10. Política de privacidad">
                    <p className="mt-3">
                        Nos preocupamos por la privacidad y la seguridad de los datos. Consulta nuestra{' '}
                        <a href="/privacidad" className={linkClass}>Política de Privacidad</a>. Al usar los Servicios,
                        aceptas quedar vinculado por nuestra Política de Privacidad, que se incorpora a estos
                        Términos Legales. Ten en cuenta que los Servicios están alojados en España. Si accedes a los
                        Servicios desde cualquier otra región del mundo con leyes u otros requisitos sobre la
                        recopilación, el uso o la divulgación de datos personales que difieran de las leyes aplicables
                        en España, al continuar usando los Servicios estás transfiriendo tus datos a España y
                        consientes expresamente que tus datos se transfieran y traten en España.
                    </p>
                    </Section>

                    <Section id="vigencia" title="11. Vigencia y terminación">
                    <p className="mt-3">
                        Estos Términos Legales permanecerán en pleno vigor y efecto mientras uses los Servicios. SIN
                        LIMITAR NINGUNA OTRA DISPOSICIÓN DE ESTOS TÉRMINOS LEGALES, NOS RESERVAMOS EL DERECHO DE, A
                        NUESTRA ENTERA DISCRECIÓN Y SIN AVISO NI RESPONSABILIDAD, DENEGAR EL ACCESO Y EL USO DE LOS
                        SERVICIOS (INCLUIDO EL BLOQUEO DE DETERMINADAS DIRECCIONES IP) A CUALQUIER PERSONA POR
                        CUALQUIER MOTIVO O SIN MOTIVO, INCLUIDO, SIN LIMITACIÓN, EL INCUMPLIMIENTO DE CUALQUIER
                        DECLARACIÓN, GARANTÍA O COMPROMISO CONTENIDO EN ESTOS TÉRMINOS LEGALES O DE CUALQUIER LEY O
                        REGLAMENTO APLICABLE. PODEMOS DAR POR TERMINADO TU USO O PARTICIPACIÓN EN LOS SERVICIOS O
                        ELIMINAR TU CUENTA Y CUALQUIER CONTENIDO O INFORMACIÓN QUE HAYAS PUBLICADO EN CUALQUIER
                        MOMENTO, SIN AVISO PREVIO, A NUESTRA ENTERA DISCRECIÓN.
                    </p>
                    <p className="mt-3">
                        Si cancelamos o suspendemos tu cuenta por cualquier motivo, tienes prohibido registrarte y
                        crear una nueva cuenta con tu nombre, un nombre falso o prestado, o el nombre de cualquier
                        tercero, aunque actúes en nombre de dicho tercero. Además de cancelar o suspender tu cuenta,
                        nos reservamos el derecho de emprender las acciones legales oportunas, incluida, sin
                        limitación, la reclamación civil, penal y cautelar.
                    </p>
                    </Section>

                    <Section id="modificaciones" title="12. Modificaciones e interrupciones">
                    <p className="mt-3">
                        Nos reservamos el derecho de cambiar, modificar o eliminar el contenido de los Servicios en
                        cualquier momento o por cualquier motivo, a nuestra entera discreción y sin previo aviso. Sin
                        embargo, no tenemos obligación de actualizar ninguna información de nuestros Servicios. No
                        seremos responsables ante ti ni ante ningún tercero de ninguna modificación, cambio de precio,
                        suspensión o interrupción de los Servicios.
                    </p>
                    <p className="mt-3">
                        No podemos garantizar que los Servicios estén disponibles en todo momento. Podemos
                        experimentar problemas de hardware, software u otros, o necesitar realizar tareas de
                        mantenimiento relacionadas con los Servicios, lo que puede provocar interrupciones, retrasos o
                        errores. Nos reservamos el derecho de cambiar, revisar, actualizar, suspender, interrumpir o
                        modificar de otro modo los Servicios en cualquier momento o por cualquier motivo, sin previo
                        aviso. Aceptas que no tenemos ninguna responsabilidad por ninguna pérdida, daño o
                        inconveniente causado por tu imposibilidad de acceder a los Servicios o usarlos durante
                        cualquier período de inactividad o interrupción de los Servicios. Nada de lo dispuesto en
                        estos Términos Legales se interpretará como una obligación de mantener y dar soporte a los
                        Servicios ni de proporcionar correcciones, actualizaciones o versiones relacionadas con ellos.
                    </p>
                    </Section>

                    <Section id="ley" title="13. Ley aplicable">
                    <p className="mt-3">
                        Estos Términos Legales se rigen e interpretan conforme a las leyes de España, y se excluye
                        expresamente la aplicación de la Convención de las Naciones Unidas sobre los Contratos de
                        Compraventa Internacional de Mercaderías. Si tu residencia habitual está en la UE y eres
                        consumidor, además cuentas con la protección que te otorgan las disposiciones obligatorias de
                        la ley de tu país de residencia. Proposite y tú aceptáis someteros a la jurisdicción no
                        exclusiva de los tribunales de Almería, lo que significa que puedes presentar una reclamación
                        para defender tus derechos como consumidor en relación con estos Términos Legales en España o
                        en el país de la UE en el que residas.
                    </p>
                    </Section>

                    <Section id="conflictos" title="14. Resolución de conflictos">
                    <p className="mt-3">
                        La Comisión Europea ofrece información sobre la{' '}
                        <a
                        href="https://consumer-redress.ec.europa.eu/index_en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                        >
                        resolución de litigios de consumo
                        </a>
                        , incluida una lista de organismos de resolución de conflictos por país, a la que puedes
                        acceder. Si quieres plantearnos este asunto, contacta con nosotros.
                    </p>
                    </Section>

                    <Section id="correcciones" title="15. Correcciones">
                    <p className="mt-3">
                        Puede haber información en los Servicios que contenga errores tipográficos, inexactitudes u
                        omisiones, incluidas descripciones, precios, disponibilidad y otra información diversa. Nos
                        reservamos el derecho de corregir cualquier error, inexactitud u omisión y de cambiar o
                        actualizar la información de los Servicios en cualquier momento, sin previo aviso.
                    </p>
                    </Section>

                    <Section id="garantias" title="16. Exención de garantías">
                    <p className="mt-3">
                        LOS SERVICIOS SE PRESTAN «TAL CUAL» Y «SEGÚN DISPONIBILIDAD». ACEPTAS QUE EL USO DE LOS
                        SERVICIOS SERÁ BAJO TU PROPIO RIESGO. EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, RECHAZAMOS
                        TODAS LAS GARANTÍAS, EXPRESAS O IMPLÍCITAS, EN RELACIÓN CON LOS SERVICIOS Y TU USO DE ELLOS,
                        INCLUIDAS, SIN LIMITACIÓN, LAS GARANTÍAS IMPLÍCITAS DE COMERCIABILIDAD, IDONEIDAD PARA UN FIN
                        DETERMINADO Y NO INFRACCIÓN. NO OFRECEMOS NINGUNA GARANTÍA NI DECLARACIÓN SOBRE LA EXACTITUD O
                        INTEGRIDAD DEL CONTENIDO DE LOS SERVICIOS NI DEL CONTENIDO DE NINGÚN SITIO WEB O APLICACIÓN
                        MÓVIL ENLAZADO A LOS SERVICIOS, Y NO ASUMIREMOS NINGUNA RESPONSABILIDAD POR: (1) ERRORES,
                        EQUIVOCACIONES O INEXACTITUDES DEL CONTENIDO Y LOS MATERIALES; (2) LESIONES PERSONALES O
                        DAÑOS MATERIALES, DE CUALQUIER NATURALEZA, DERIVADOS DE TU ACCESO Y USO DE LOS SERVICIOS; (3)
                        CUALQUIER ACCESO O USO NO AUTORIZADO DE NUESTROS SERVIDORES SEGUROS Y/O DE TODA LA
                        INFORMACIÓN PERSONAL Y/O FINANCIERA ALMACENADA EN ELLOS; (4) CUALQUIER INTERRUPCIÓN O CESE DE
                        LA TRANSMISIÓN HACIA O DESDE LOS SERVICIOS; (5) CUALQUIER ERROR, VIRUS, TROYANO O SIMILAR QUE
                        UN TERCERO PUEDA TRANSMITIR HACIA O A TRAVÉS DE LOS SERVICIOS; Y/O (6) CUALQUIER ERROR U
                        OMISIÓN EN EL CONTENIDO Y LOS MATERIALES, O CUALQUIER PÉRDIDA O DAÑO DE CUALQUIER TIPO SUFRIDO
                        COMO CONSECUENCIA DEL USO DE CUALQUIER CONTENIDO PUBLICADO, TRANSMITIDO O PUESTO A
                        DISPOSICIÓN DE OTRO MODO A TRAVÉS DE LOS SERVICIOS. NO GARANTIZAMOS, RESPALDAMOS, AVALAMOS NI
                        ASUMIMOS RESPONSABILIDAD POR NINGÚN PRODUCTO O SERVICIO ANUNCIADO U OFRECIDO POR UN TERCERO A
                        TRAVÉS DE LOS SERVICIOS, DE NINGÚN SITIO WEB ENLAZADO, NI DE NINGÚN SITIO WEB O APLICACIÓN
                        MÓVIL QUE APAREZCA EN UN BANNER U OTRA PUBLICIDAD, Y NO SEREMOS PARTE NI RESPONSABLES DE
                        SUPERVISAR NINGUNA TRANSACCIÓN ENTRE TÚ Y TERCEROS PROVEEDORES DE PRODUCTOS O SERVICIOS. COMO
                        EN LA COMPRA DE CUALQUIER PRODUCTO O SERVICIO A TRAVÉS DE CUALQUIER MEDIO O ENTORNO, DEBES
                        USAR TU MEJOR CRITERIO Y ACTUAR CON PRECAUCIÓN CUANDO SEA APROPIADO.
                    </p>
                    </Section>

                    <Section id="responsabilidad" title="17. Limitación de responsabilidad">
                    <p className="mt-3">
                        EN NINGÚN CASO NOSOTROS NI NUESTROS DIRECTORES, EMPLEADOS O AGENTES SEREMOS RESPONSABLES ANTE
                        TI O ANTE CUALQUIER TERCERO POR NINGÚN DAÑO DIRECTO, INDIRECTO, CONSECUENTE, EJEMPLAR,
                        INCIDENTAL, ESPECIAL O PUNITIVO, INCLUIDOS EL LUCRO CESANTE, LA PÉRDIDA DE INGRESOS, LA
                        PÉRDIDA DE DATOS U OTROS DAÑOS DERIVADOS DE TU USO DE LOS SERVICIOS, AUNQUE SE NOS HAYA
                        ADVERTIDO DE LA POSIBILIDAD DE DICHOS DAÑOS.
                    </p>
                    </Section>

                    <Section id="indemnizacion" title="18. Indemnización">
                    <p className="mt-3">
                        Aceptas defendernos, indemnizarnos y mantenernos indemnes, incluidas nuestras filiales,
                        empresas asociadas y todos nuestros respectivos directivos, agentes, socios y empleados,
                        frente a cualquier pérdida, daño, responsabilidad, reclamación o demanda, incluidos los
                        honorarios y gastos razonables de abogados, presentada por cualquier tercero debido a o como
                        consecuencia de: (1) tus Contribuciones; (2) el uso de los Servicios; (3) el incumplimiento de
                        estos Términos Legales; (4) cualquier incumplimiento de tus declaraciones y garantías
                        establecidas en estos Términos Legales; (5) tu violación de los derechos de un tercero,
                        incluidos, entre otros, los derechos de propiedad intelectual; o (6) cualquier acto
                        manifiestamente dañino hacia cualquier otro usuario de los Servicios con el que hayas
                        contactado a través de ellos. No obstante lo anterior, nos reservamos el derecho, a tu costa,
                        de asumir la defensa y el control exclusivos de cualquier asunto por el que debas
                        indemnizarnos, y aceptas cooperar, a tu costa, con nuestra defensa frente a dichas
                        reclamaciones. Haremos esfuerzos razonables para notificarte cualquier reclamación, acción o
                        procedimiento sujeto a esta indemnización en cuanto tengamos conocimiento de ello.
                    </p>
                    </Section>

                    <Section id="datos" title="19. Datos de usuario">
                    <p className="mt-3">
                        Mantendremos ciertos datos que transmitas a los Servicios con el fin de gestionar su
                        rendimiento, así como datos relativos a tu uso de los Servicios. Aunque realizamos copias de
                        seguridad periódicas, eres el único responsable de todos los datos que transmitas o que se
                        relacionen con cualquier actividad que hayas realizado usando los Servicios. Aceptas que no
                        tendremos ninguna responsabilidad ante ti por la pérdida o corrupción de dichos datos, y
                        renuncias por la presente a cualquier derecho de acción contra nosotros derivado de dicha
                        pérdida o corrupción.
                    </p>
                    </Section>

                    <Section id="comunicaciones" title="20. Comunicaciones electrónicas, transacciones y firmas">
                    <p className="mt-3">
                        Visitar los Servicios, enviarnos correos electrónicos y completar formularios en línea
                        constituyen comunicaciones electrónicas. Consientes recibir comunicaciones electrónicas y
                        aceptas que todos los acuerdos, avisos, divulgaciones y otras comunicaciones que te
                        facilitemos por vía electrónica, por correo electrónico y en los Servicios, cumplen cualquier
                        requisito legal de que dichas comunicaciones se hagan por escrito. POR LA PRESENTE ACEPTAS EL
                        USO DE FIRMAS, CONTRATOS, PEDIDOS Y OTROS REGISTROS ELECTRÓNICOS, Y LA ENTREGA ELECTRÓNICA DE
                        AVISOS, POLÍTICAS Y REGISTROS DE TRANSACCIONES INICIADAS O COMPLETADAS POR NOSOTROS O A
                        TRAVÉS DE LOS SERVICIOS. Renuncias por la presente a cualquier derecho o requisito
                        establecido en cualquier estatuto, reglamento, norma, ordenanza u otra ley de cualquier
                        jurisdicción que exija una firma original o la entrega o conservación de registros no
                        electrónicos, o a pagos o concesiones de crédito por medios distintos de los electrónicos.
                    </p>
                    </Section>

                    <Section id="varios" title="21. Varios">
                    <p className="mt-3">
                        Estos Términos Legales y cualquier política o norma de funcionamiento que publiquemos en los
                        Servicios o en relación con ellos constituyen el acuerdo y entendimiento completos entre tú y
                        nosotros. Nuestra omisión en el ejercicio o la aplicación de cualquier derecho o disposición
                        de estos Términos Legales no constituirá una renuncia a dicho derecho o disposición. Estos
                        Términos Legales operan en la máxima medida permitida por la ley. Podemos ceder todos o parte
                        de nuestros derechos y obligaciones a otros en cualquier momento. No seremos responsables de
                        ninguna pérdida, daño, retraso o falta de actuación causados por cualquier causa fuera de
                        nuestro control razonable. Si se determina que alguna disposición o parte de una disposición
                        de estos Términos Legales es ilegal, nula o inaplicable, esa disposición o parte se
                        considerará separable de estos Términos Legales y no afectará a la validez y aplicabilidad de
                        las disposiciones restantes. Estos Términos Legales o el uso de los Servicios no crean
                        ninguna empresa conjunta, sociedad, relación laboral ni de agencia entre tú y nosotros.
                        Aceptas que estos Términos Legales no se interpretarán en nuestra contra por el hecho de
                        haberlos redactado nosotros. Renuncias por la presente a todas las defensas que puedas tener
                        basadas en la forma electrónica de estos Términos Legales y en la falta de firma de las partes
                        para formalizarlos.
                    </p>
                    </Section>

                    <Section id="contacto" title="22. Contacto">
                    <p className="mt-3">
                        Para resolver una queja sobre los Servicios o para recibir más información sobre su uso,
                        contacta con nosotros en:
                    </p>
                    <address className="mt-3 not-italic">
                        <strong className="text-foreground">Proposite</strong>
                        <br />
                        Nombre calle, 000, planta 0º, puerta 00
                        <br />
                        Almería, Almería 00000
                        <br />
                        España
                        <br />
                        Teléfono: +34 000 00 00 00
                        <br />
                        <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>
                    </address>
                    </Section>
                </div>
            </article>
            </div>

        </div>
    </AppLayout>
  )
}