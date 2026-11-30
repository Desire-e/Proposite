import { FileText } from 'lucide-react';
import AppLayout from '@/layouts/AppLayout';

const sections = [
  { id: 'resumen', title: 'Resumen de puntos clave' },
  { id: 'informacion', title: '1. Información que recopilamos' },
  { id: 'tratamiento', title: '2. Cómo tratamos tu información' },
  { id: 'compartir', title: '3. Con quién la compartimos' },
  { id: 'cookies', title: '4. Cookies y seguimiento' },
  { id: 'conservacion', title: '5. Conservación' },
  { id: 'seguridad', title: '6. Seguridad' },
  { id: 'derechos', title: '7. Tus derechos' },
  { id: 'no-rastrear', title: '8. Controles «No rastrear»' },
  { id: 'actualizaciones', title: '9. Actualizaciones' },
  { id: 'contacto', title: '10. Contacto' },
  { id: 'consulta-datos', title: '11. Consultar, actualizar o eliminar datos' },
];

const linkClass =
  'font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary';
const listClass = 'mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-secondary';

export default function PrivacyIndex() {
  return (
    <AppLayout headTitle='Política de privacidad | Proposite'>
        <div className="mx-auto w-full max-w-6xl px-4 py-6 flex flex-col gap-5">
            
            <section className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                            <FileText className="size-4" aria-hidden="true" />
                            Información legal
                        </p>

                        <h1 className="font-heading text-4xl font-bold text-foreground sm:text-5xl">
                            Política de privacidad
                        </h1>

                        <div className="mt-8 max-w-3xl text-sm text-foreground space-y-3">
                            <p>
                                {`Esta Política de Privacidad de Proposite («nosotros» o «nuestro») describe cómo y por qué 
                                podemos acceder a, recopilar, almacenar, usar y/o compartir («tratar») tu información personal 
                                cuando utilizas nuestros servicios («Servicios»), incluso cuando: `}
                            </p>

                            <ul className='list-disc list-inside'>
                                <li>Visitas nuestro sitio web en proposite.es o cualquier otro sitio nuestro que enlace 
                                    a esta Política de Privacidad.
                                </li>
                                <li>
                                    Interactúas con nosotros de otras formas relacionadas, incluidas actividades de marketing o eventos.
                                </li>
                            </ul>

                            <p>
                                {`¿Preguntas o dudas? Leer esta Política de Privacidad te ayudará a comprender tus derechos y 
                                opciones de privacidad. Somos responsables de decidir cómo se trata tu información personal. 
                                Si no estás de acuerdo con nuestras políticas y prácticas, por favor no uses nuestros Servicios. 
                                Si aún tienes preguntas o dudas, escríbenos a `}
                                <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>.
                            </p>
                        </div>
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
                <aside className="rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-24">
                    <h2 className="font-heading text-lg font-bold">En esta página</h2>

                    <nav aria-label="Secciones de la política" className="mt-4 flex flex-col gap-1.5">
                    {sections.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            className="rounded-lg px-3 py-2 text-sm leading-5 text-neutral-foreground transition 
                            hover:bg-tertiary hover:text-primary focus-visible:outline-none focus-visible:ring-2 
                            focus-visible:ring-primary"
                        >
                            {section.title}
                        </a>
                    ))}
                    </nav>
                </aside>

                <article className="min-w-0 rounded-2xl border border-border bg-white p-5 sm:p-8 lg:p-10">
                    <div className="flex flex-col gap-9 text-sm leading-7 text-neutral-foreground sm:text-[15px]">
                        <section id="resumen" className="scroll-mt-28">
                            <h2 className="font-heading text-3xl font-bold text-foreground">Resumen de puntos clave</h2>

                            <p className="mt-3">
                                Este resumen recoge los puntos clave de nuestra Política de Privacidad. Puedes encontrar más
                                detalles sobre cada tema en la sección indicada o en el índice.
                            </p>

                            <ul className={listClass}>
                                <li>
                                    <strong className="text-foreground">¿Qué información personal tratamos?</strong> Cuando visitas,
                                    usas o navegas por nuestros Servicios, podemos tratar información personal según cómo interactúes
                                    con nosotros y con los Servicios, las decisiones que tomes y los productos y funciones que
                                    utilices. 
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Tratamos información personal sensible?</strong> Parte de la
                                    información puede considerarse «especial» o «sensible» en determinadas jurisdicciones, por ejemplo
                                    el origen racial o étnico, la orientación sexual y las creencias religiosas. Podemos tratar
                                    información personal sensible cuando sea necesario, con tu consentimiento o cuando la ley aplicable
                                    lo permita. 
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Recopilamos información de terceros?</strong> No recopilamos
                                    información de terceros.
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Cómo tratamos tu información?</strong> Tratamos tu información
                                    para prestar, mejorar y administrar nuestros Servicios, comunicarnos contigo, garantizar la
                                    seguridad y prevenir fraudes, y cumplir la ley. También podemos tratarla para otros fines con tu
                                    consentimiento. Solo la tratamos cuando tenemos una base legal válida para hacerlo.{' '}
                                </li>
                                <li>
                                    <strong className="text-foreground">
                                    ¿En qué situaciones y con qué terceros compartimos información personal?
                                    </strong>{' '}
                                    Podemos compartir información en situaciones concretas y con terceros concretos.{' '}
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Cómo protegemos tu información?</strong> Contamos con procesos
                                    y procedimientos organizativos y técnicos adecuados para proteger tu información personal. Sin
                                    embargo, ninguna transmisión electrónica por internet ni tecnología de almacenamiento puede
                                    garantizarse como 100 % segura, por lo que no podemos prometer ni garantizar que hackers,
                                    ciberdelincuentes u otros terceros no autorizados no logren vulnerar nuestra seguridad y
                                    recopilar, acceder, sustraer o modificar tu información de forma indebida.{' '}
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Cuáles son tus derechos?</strong> Según el lugar donde te
                                    encuentres, la legislación de privacidad aplicable puede otorgarte determinados derechos sobre tu
                                </li>
                                <li>
                                    <strong className="text-foreground">¿Cómo ejerces tus derechos?</strong> La forma más sencilla es {' '}
                                    enviar una solicitud de acceso del titular de los datos o contactar con nosotros. Estudiaremos y {' '}
                                    atenderemos cualquier solicitud conforme a la normativa de protección de datos aplicable.{' '}
                                </li>
                            </ul>

                            <p className="mt-3">
                                ¿Quieres saber más sobre lo que hacemos con la información que recopilamos? Consulta a
                                continuación la Política de Privacidad completa.
                            </p>
                        </section>

                        <section id="informacion" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">1. ¿Qué información recopilamos?</h2>

                            <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                                Información personal que nos proporcionas
                            </h3>

                            <p className="mt-2 italic">En resumen: recopilamos la información personal que nos proporcionas.</p>

                            <p className="mt-3">
                                Recopilamos la información personal que nos facilitas voluntariamente cuando te registras en los
                                Servicios, cuando muestras interés en obtener información sobre nosotros o nuestros productos y
                                Servicios, cuando participas en actividades de los Servicios o cuando, de cualquier otro modo, te
                                pones en contacto con nosotros.
                            </p>

                            <p className="mt-3">
                                <strong className="text-foreground">Información personal facilitada por ti.</strong> La información
                                personal que recopilamos depende del contexto de tus interacciones con nosotros y con los Servicios,
                                de las decisiones que tomes y de los productos y funciones que utilices. Puede incluir lo siguiente:
                            </p>

                            <ul className={listClass}>
                                <li>nombres</li>
                                <li>números de teléfono</li>
                                <li>direcciones de correo electrónico</li>
                                <li>nombres de usuario</li>
                                <li>contraseñas</li>
                                <li>datos de contacto o de autenticación</li>
                            </ul>

                            <p className="mt-3">
                                <strong className="text-foreground">Información sensible.</strong> Cuando es necesario, con tu
                                consentimiento o cuando la ley aplicable lo permite, tratamos las siguientes categorías de
                                información sensible:
                            </p>

                            <ul className={listClass}>
                                <li>datos de estudiantes</li>
                                <li>números de la Seguridad Social u otros identificadores oficiales</li>
                            </ul>

                            <p className="mt-3">
                                Toda la información personal que nos proporciones debe ser veraz, completa y exacta, y debes
                                notificarnos cualquier cambio en ella.
                            </p>
                        </section>

                        <section id="tratamiento" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">2. ¿Cómo tratamos tu información?</h2>

                            <p className="mt-2 italic">
                                En resumen: tratamos tu información para prestar, mejorar y administrar nuestros Servicios,
                                comunicarnos contigo, garantizar la seguridad y prevenir fraudes, y cumplir la ley. También podemos
                                tratarla para otros fines con tu consentimiento.
                            </p>

                            <p className="mt-3">
                                Tratamos tu información personal por diversos motivos, según cómo interactúes con nuestros
                                Servicios, entre ellos:
                            </p>

                            <ul className={listClass}>
                                <li>
                                    <strong className="text-foreground">
                                        Facilitar la creación de cuentas y la autenticación, y gestionar las cuentas de usuario.
                                    </strong>{' '}
                                    Podemos tratar tu información para que puedas crear tu cuenta e iniciar sesión, así como para
                                    mantenerla en funcionamiento.
                                </li>
                                <li>
                                    <strong className="text-foreground">
                                        Prestar y facilitar la prestación de los servicios al usuario.
                                    </strong>{' '}
                                    Podemos tratar tu información para ofrecerte el servicio solicitado.
                                </li>
                                <li>
                                    <strong className="text-foreground">Administrar sorteos y concursos.</strong> Podemos tratar tu
                                    información para administrar sorteos y concursos.
                                </li>
                            </ul>
                        </section>

                        <section id="compartir" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                3. ¿Cuándo y con quién compartimos tu información personal?
                            </h2>

                            <p className="mt-2 italic">
                                En resumen: podemos compartir información en las situaciones específicas descritas en esta sección
                                y/o con los siguientes terceros.
                            </p>

                            <p className="mt-3">Podemos necesitar compartir tu información personal en las siguientes situaciones:</p>

                            <ul className={listClass}>
                                <li>
                                    <strong className="text-foreground">Transferencias empresariales.</strong> Podemos compartir o
                                    transferir tu información en relación con, o durante las negociaciones de, cualquier fusión, venta
                                    de activos de la empresa, financiación o adquisición de la totalidad o de una parte de nuestro
                                    negocio por parte de otra empresa.
                                </li>
                            </ul>
                        </section>

                        <section id="cookies" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                4. ¿Usamos cookies y otras tecnologías de seguimiento?
                            </h2>

                            <p className="mt-2 italic">
                                En resumen: podemos usar cookies y otras tecnologías de seguimiento para recopilar y almacenar tu
                                información.
                            </p>

                            <p className="mt-3">
                                Podemos usar cookies y tecnologías de seguimiento similares (como balizas web y píxeles) para
                                recopilar información cuando interactúas con nuestros Servicios. Algunas tecnologías de seguimiento
                                en línea nos ayudan a mantener la seguridad de nuestros Servicios y de tu cuenta, evitar fallos,
                                corregir errores, guardar tus preferencias y asistir en las funciones básicas del sitio.
                            </p>

                            <p className="mt-3">
                                También permitimos que terceros y proveedores de servicios usen tecnologías de seguimiento en línea
                                en nuestros Servicios con fines analíticos y publicitarios, por ejemplo para ayudar a gestionar y
                                mostrar anuncios o para adaptarlos a tus intereses. Estos terceros y proveedores usan su tecnología
                                para ofrecer publicidad sobre productos y servicios adaptados a tus intereses, que puede aparecer
                                tanto en nuestros Servicios como en otros sitios web.
                            </p>

                            <p className="mt-3">
                                La información específica sobre cómo usamos estas tecnologías y cómo puedes rechazar determinadas
                                cookies se detalla en nuestra Política de Cookies.
                            </p>
                        </section>

                        <section id="conservacion" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                5. ¿Durante cuánto tiempo conservamos tu información?
                            </h2>

                            <p className="mt-2 italic">
                                En resumen: conservamos tu información durante el tiempo necesario para cumplir los fines descritos
                                en esta Política de Privacidad, salvo que la ley exija otra cosa.
                            </p>

                            <p className="mt-3">
                                Solo conservaremos tu información personal durante el tiempo necesario para los fines establecidos
                                en esta Política de Privacidad, salvo que la ley exija o permita un período de conservación más
                                largo (por ejemplo, requisitos fiscales, contables u otros requisitos legales). Ninguno de los fines
                                de esta política requerirá que conservemos tu información personal durante más tiempo que el período
                                en el que los usuarios mantengan una cuenta con nosotros.
                            </p>

                            <p className="mt-3">
                                Cuando no tengamos una necesidad empresarial legítima y continuada de tratar tu información
                                personal, la eliminaremos o la anonimizaremos. Si esto no es posible (por ejemplo, porque tu
                                información personal se ha almacenado en copias de seguridad), la almacenaremos de forma segura y la
                                aislaremos de cualquier tratamiento posterior hasta que sea posible eliminarla.
                            </p>
                        </section>

                        <section id="seguridad" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                6. ¿Cómo mantenemos segura tu información?
                            </h2>

                            <p className="mt-2 italic">
                                En resumen: nos esforzamos por proteger tu información personal mediante un sistema de medidas de
                                seguridad organizativas y técnicas.
                            </p>

                            <p className="mt-3">
                                Hemos implementado medidas de seguridad técnicas y organizativas adecuadas y razonables, diseñadas
                                para proteger la seguridad de la información personal que tratamos. Sin embargo, a pesar de nuestras
                                salvaguardas y esfuerzos, ninguna transmisión electrónica por internet ni tecnología de
                                almacenamiento de información puede garantizarse como 100 % segura, por lo que no podemos prometer ni
                                garantizar que hackers, ciberdelincuentes u otros terceros no autorizados no logren vulnerar nuestra
                                seguridad y recopilar, acceder, sustraer o modificar tu información de forma indebida. Aunque
                                haremos todo lo posible por proteger tu información personal, la transmisión de información personal
                                hacia y desde nuestros Servicios es por tu cuenta y riesgo. Solo debes acceder a los Servicios en un
                                entorno seguro.
                            </p>
                        </section>

                        <section id="derechos" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">7. ¿Cuáles son tus derechos de privacidad?</h2>

                            <p className="mt-2 italic">
                                En resumen: puedes consultar, modificar o cancelar tu cuenta en cualquier momento, según tu país,
                                provincia o estado de residencia.
                            </p>

                            <p className="mt-3">
                                <strong className="text-foreground">Retirar tu consentimiento:</strong> si nos basamos en tu
                                consentimiento para tratar tu información personal, que puede ser expreso y/o tácito según la ley
                                aplicable, tienes derecho a retirarlo en cualquier momento. Puedes hacerlo contactando con nosotros
                                mediante los datos de la sección.
                            </p>

                            <p className="mt-3">
                                No obstante, ten en cuenta que esto no afectará a la licitud del tratamiento realizado antes de su
                                retirada ni, cuando la ley aplicable lo permita, al tratamiento de tu información personal basado en
                                fundamentos legales distintos del consentimiento.
                            </p>

                            <h3 className="mt-4 font-heading text-lg font-bold text-foreground">Información de la cuenta</h3>

                            <p className="mt-2">
                                Si en algún momento quieres consultar o modificar la información de tu cuenta, o cancelarla, puedes:
                            </p>

                            <ul className={listClass}>
                                <li>Iniciar sesión en la configuración de tu cuenta y actualizar tu cuenta de usuario.</li>
                                <li>Contactar con nosotros mediante la información de contacto facilitada.</li>
                            </ul>

                            <p className="mt-3">
                                Cuando solicites la cancelación de tu cuenta, la desactivaremos o eliminaremos junto con tu
                                información de nuestras bases de datos activas. Sin embargo, podemos conservar cierta información en
                                nuestros archivos para prevenir fraudes, solucionar problemas, colaborar en investigaciones, hacer
                                cumplir nuestras condiciones legales y/o cumplir los requisitos legales aplicables.
                            </p>

                            <p className="mt-3">
                                <strong className="text-foreground">Cookies y tecnologías similares:</strong> la mayoría de los
                                navegadores web aceptan cookies por defecto. Si lo prefieres, normalmente puedes configurar tu
                                navegador para eliminar o rechazar cookies. Si decides eliminarlas o rechazarlas, algunas funciones
                                o servicios de nuestros Servicios podrían verse afectados.
                            </p>

                            <p className="mt-3">
                                Si tienes preguntas o comentarios sobre tus derechos de privacidad, puedes escribirnos a{' '}
                                <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>.
                            </p>
                        </section>

                        <section id="no-rastrear" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                8. Controles para las funciones «No rastrear»
                            </h2>

                            <p className="mt-3">
                                La mayoría de los navegadores web y algunos sistemas operativos y aplicaciones móviles incluyen una
                                función o ajuste «No rastrear» (Do-Not-Track, «DNT») que puedes activar para indicar tu preferencia
                                de que no se supervisen ni recopilen datos sobre tu actividad de navegación en línea. En la
                                actualidad no se ha establecido ningún estándar tecnológico uniforme para reconocer e implementar
                                las señales DNT. Por ello, no respondemos actualmente a las señales DNT de los navegadores ni a
                                ningún otro mecanismo que comunique automáticamente tu decisión de no ser rastreado en línea. Si se
                                adopta un estándar de seguimiento en línea que debamos cumplir en el futuro, te informaremos de esa
                                práctica en una versión revisada de esta Política de Privacidad.
                            </p>
                        </section>

                        <section id="actualizaciones" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">9. ¿Actualizamos esta política?</h2>

                            <p className="mt-2 italic">
                                En resumen: sí, actualizaremos esta política cuando sea necesario para cumplir la legislación
                                pertinente.
                            </p>

                            <p className="mt-3">
                                Podemos actualizar esta Política de Privacidad de vez en cuando. La versión actualizada se indicará
                                con una fecha de «Revisión» actualizada en la parte superior de esta Política de Privacidad. Si
                                realizamos cambios sustanciales, podemos notificártelo publicando un aviso destacado sobre ellos o
                                enviándote una notificación directa. Te recomendamos revisar esta Política de Privacidad con
                                frecuencia para estar informado de cómo protegemos tu información.
                            </p>
                        </section>

                        <section id="contacto" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                10. ¿Cómo puedes contactar con nosotros sobre esta política?
                            </h2>

                            <p className="mt-3">
                                Si tienes preguntas o comentarios sobre esta política, puedes escribirnos a{' '}
                                <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a> o contactarnos por
                                correo postal en:
                            </p>

                            <address className="mt-3 not-italic">
                                <strong className="text-foreground">Proposite</strong>
                                <br />
                                Nombre calle, 000, planta 0º, puerta 00
                                <br />
                                Almería, Almería 00000
                                <br />
                                España
                            </address>
                        </section>

                        <section id="consulta-datos" className="scroll-mt-28">
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                                11. ¿Cómo puedes consultar, actualizar o eliminar los datos que recopilamos de ti?
                            </h2>

                            <p className="mt-3">
                                Según la legislación aplicable de tu país, puedes tener derecho a solicitar el acceso a la
                                información personal que recopilamos de ti, a conocer cómo la hemos tratado, a corregir inexactitudes
                                o a eliminar tu información personal. También puedes tener derecho a retirar tu consentimiento para
                                el tratamiento de tu información personal. Estos derechos pueden estar limitados en algunas
                                circunstancias por la ley aplicable. Para solicitar la consulta, actualización o eliminación de tu
                                información personal, rellena y envía una solicitud de acceso del titular de los datos a {' '}
                                <a href="mailto:info@proposite.es" className={linkClass}>info@proposite.es</a>.
                            </p>
                        </section>
                    </div>
                </article>
            </div>
        </div>
    </AppLayout>

  )
}
