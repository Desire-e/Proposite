# Proposite

Red social para conectar a opositores en España. Cada oposición tiene su propia comunidad moderada, donde los opositores comparten preguntas e interaccionan en un foro, realizan seguimiento de su temario oficial estudiado, y practican con tests de corrección automática.

Proyecto final de CFGS en Desarrollo de Apliacaciones Web (DAW), desarrollado con **Laravel 12**, **React 19**, **TypeScript** e **Inertia.js**, y desplegado en **AWS**.

![Captura de Proposite](./landing-page-capt.png)

---

## Demo

La apliación web se desplegó en AWS Academy Learner Lab para la defensa del proyecto. Ese entono detiene el servidor cuando la sesión del laboratorio del alumnado termina, por lo que no hay una demo permanente aún. Mientras tanto, puede ver la web en este video de demostración, o ejecutar el proyecto en local siguiendo los pasos descritos más abajo. 

[Video de la demo](https://youtu.be/16SvpM81S5w)

---

## Funcionalidades

Esta es la primera versión de Proposite: la verificación de email, recuperación de contraseña, subida de archivos y pagos están fuera del alcance de esta. (Ver [Roadmap](#roadmap)).

### Para opositores
- **Comunidad por oposición:** cada usuario se une a una comunidad, que representa la oposición a la que se quiere presentar, cuando inicia sesión en ella. La demo incluye 2, con su temario oficial extraído del BOE: *Auxiliar Administrativo del Estado* Y *Policía Nacional (Escala Básica)*
- **Foro:** publicaciones, comentarios, y "Me sirvió", similar a un like
- **Temario:** temas agrupados por bloque, con recursos a modo de link que dirige a la página del BOE con la legislación correspondiente al tema, junto una checklist personal para marcar temas estudiados
- **Tests de práctica:** tests de múltiples opciones, por tema. Con estadísticas de los tests (mejor puntaje en cada uno, ranking de la media en la comunidad...). Se corrigen automáticamente en el servidor, sobre 10, y el resultado se muestra junto con su corrección
- **Perfil:** muestra estadísticas basadas en los tests realizados, y basadas en el progreso del temario. Además, muestra su actividad reciente en el foro. Puede visualizar su propio perfil y editarlo, o visualizar el de otros opositores de su comunidad
- **Reportes:** los usuarios pueden reportar publicaciones, comentarios y otros usuarios de su comunidad, una vez por elemento
- **Avatares:** cuando el usuario se registra, se genera un avatar con las iniciales de su nombre, sin almacenmiento de imágenes

### Para administradores
- **Moderación por comunidad:** el administrador elige la comunidad que desea moderar. La elección se mantiene entre sesiones y puede cambiarla desde su panel de administrador.
- **Acceso solo lectura:** los administradores pueden navegar por el foro, temario y tests. Puede realizar tests en "modo prueba" sin guardar su resultado, pero no puede crear posts o comentarios, reaccionar con "Me sirvió" o reportar. 
- **Panel administrador:** muestra reportes pendientes y sus acciones disponibles (omitir, eliminar, banear autor).
- **Administración de usuarios:** listado de usuarios de una comunidad donde puede banear o revocar baneos de los usuarios, eliminando o restaurando además el contenido creado por el usuario.
- **Administración de contenido:** puede eliminar publicaciones y comentarios; crear, editar y eliminar tests (5 a 15 preguntas, 3 a 4 opciones por cada una); y añadir, editar o eliminar los recursos de cada tema del temario. Un test solo podrá ser editado si no tiene intentos de un opositor.

### General
- Single-page application: navegación son una recarga completa de la página
- Acceso basado en roles (opositor y administrador)
- Validaciones en server-side, con errores mostrados junto cada campo.
- Diseño responsive, comprobado desde distintos dispositivos móviles y de sobremesa.

---

## Stack
- **Backend:** PHP 8.2+ y Laravel 12
- **Frontend:** React 19 y TypeScript 5.7
- **Puente entre Servidor-cliente:** Inertia.js 2, y Ziggy para usar las rutas de Laravel en React
- **Estilos:** Tailwind CSS 4, con componentes Radix UI y Lucide icons
- **Punto de inicio:** [Starter Kit Laravel 12 React oficial](https://laravel.com/php/docs/12.x/starter-kits)
- **Idioma:** [laravel-lang/common](https://github.com/Laravel-Lang/common)
- **Sistema Gestor de Base de datos:** MySQL
- **Bundler:** Vite
- **Calidad del código:** Laravel Pint, ESLint y Prettier
- **CI:** GitHub Actions
- **Hosting:** AWS EC2 (Ubuntu, Nginx y PHP-FPM) y Amazon RDS para base de datos MySQL
- **Version Control:** Git + GitHub

Las versiones exactas se encuentran en [`composer.json`](./composer.json) y [`package.json`](./package.json).

---

## Puesta en funcionamiento

### Requisitos

- PHP 8.2+
- Composer
- Node.js and npm
- MySQL
- Git

### Pasos para arrancar en entorno local

1. Clona el repositorio e instala las dependencias.

```bash
git clone https://github.com/Desire-e/Proposite.git
cd Proposite

composer install
npm install
```

2. Configura las variables de entorno y genera la app key.

```bash
cp .env.example .env
php artisan key:generate
```

> `.env.production.example` es una plantilla para entorno de producción. Para desarrollo local, copia `.env.example`.

> **Importante:** `ADMIN_PASSWORD` y `DEMO_PASSWORD` son las contraseñas de las cuentas para la demo. Sin ellas, los datos de la demo no se cargarán. Estas contraseñas no se almacenan en el código, ya que el repositorio es público, y se leen mediante `config/demo.php`, pues `env()` devuelve `null` fuera de los archivos de configuración cuando la cache de configuración está habilitada.

3. Crea una base de datos vacía llamada `proposite`. Entonces, ejecuta las migraciones y las seedersde la base de datos para poblarla con los datos de la demo.

```bash
php artisan migrate --seed
```

4. Ejecuta la app desde 2 terminales:

```bash
php artisan serve
```

```bash
npm run dev
```

Abre [http://localhost:8000](http://localhost:8000) en tu navegador.

---

## Datos de la demo

Los seeders llenan la base de datos con contenido realista, y se pueden ejecutar varias veces sin obtener datos duplicados:

- **Datos oficiales:** 2 oposiciones, con temarios oficiales publicados por el BOE, y sus recursos anexados como links a la legislación consolidada en el sitio web del BOE 
- **Tests propios:** 16 tests con sus preguntas, redactados a partir de la legislación enlazada. No son preguntas oficiales de los exámenes.
- **Datos aleatorios:** 30 candidatos, publicaciones, comentarios, reacciones "Me sirvió", intentos de tests, temarios estudiados, reportes, y un usuario baneado por  comunidad.

### Cuentas de prueba para la demo

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@example.com` | `ADMIN_PASSWORD` |
| Opositor (*Auxiliar Administrativo*) | `lucia.romero@example.com` | `DEMO_PASSWORD` |
| Opositor (*Policía Nacional*) | `daniel.ortega@example.com` | `DEMO_PASSWORD` |

---

## Estructura del proyecto

```text
app/
    Enums/              
    Http/
        Controllers/    # Controladores para acciones de usuario
            Admin/      # Controladores para acciones de administrador
            Auth/       # Login y registro
        Middleware/     # Comprobación de acceso por rol
        Requests/       # Validación de formularios (Form Requests)
    Models/             # Modelos Eloquent
    Policies/           # Reglas de autorización por modelo
    Services/           # Lógica de negocio (corrección, estadísticas, ...)
database/
    migrations/
    seeders/            # Temario oficial y datos de la demo
resources/js/
    components/         # Componentes React
        ui/             # Componente genéricos, sin lógica de negocio
        admin/          # Componentes de cada sección
        foro/ 
        temario/ 
        tests/   
    hooks/              # Hooks propios
    layouts/            # Layouts
    lib/                # Funciones auxiliares
    pages/              # Páginas Inertia
    types/              # Tipos TypeScript compartidos
routes/
    web.php             # Rutas por rol
    auth.php            # Login, registros y logout
deploy.sh               # Script de actualización para el servidor en producción
```

---

## Decisiones técnicas

- **Monolítica con Inertia.js en lugar de REST API:** una SPA React con REST API Laravel significaba duplicar trabajo y testing en un corto periodo disponible para realizar el proyecto (25 de septiembre - 10 de diciembre). Inertia mantiene el enrutamiento, vlidación y autorización en Laravel mientras cada página es un componente React. Livewire se consideró, pero no se obtendrían las ventajas de React
- **Separación de servicios y controladores minimalístas:** los controladores solo reciben peticiones y devuelven las páginas en respuesta. La lógica (correciones de test, estadísticas, datos del panel administrador...) se extrae y/o se calcula desde `app/Services` para compartirla entre controladores
- **Middleware y Policies en lugar de paquetes de permisos:** middlewares para control de acceso a rutas, y policies para control de acciones en cada modelo. Con solo 2 roles, un paquete como Spatie Permission no se necesitó
- **404 o 403 de forma intencionada:** el contenido que proveniente de otra comunidad, o el contenido eliminado, devuelve un 404, por lo que "no existe" para ese usuario. El contenido que sí existe, pero que el usuario no tiene permiso para modificar, devuelve un 403
- **Eliminaciones reversibles:** el bloqueo de un usuario o la eliminación de cualquier contenido ejecutan una eliminación lógica (soft delete), que además se propaga a los elementos dependientes mediante eventos de los modelos de Eloquent. Al restaurar, solo se recuperan los elementos dependientes eliminados en ese mismo momento o con posterioridad, pero no aquellos que fueron eliminados anteriormente por otros motivos.
- **Reportes polimórficos:** un reporte puede hacer referencia a una publicación, un comentario o un usuario, utilizando alias cortos (`enforceMorphMap`) y una restricción de unicidad para evitar que un mismo usuario reporte el mismo elemento dos veces.
- **Campo independiente para la comunidad moderada:** los administradores se almacenan en el campo `oposicion_moderada_id` en lugar de en `oposicion_id`, de modo que nunca se contabilizan como miembros de una comunidad.
- **Corrección de pruebas en la sesión:** en la base de datos solo se almacena la puntuación. El detalle de la corrección se mantiene en la sesión, lo que permite recargar la página de resultados sin necesidad de una tabla adicional.
- **Campos protegidos:** algunos campos no admiten asignación masiva, por lo que no pueden ser modificados a través de una solicitud.

---

## Pruebas


Las pruebas se realizaron de forma manual, tanto en entornos locales como en producción, utilizando tanto un equipo de escritorio como un dispositivo móvil real. El plan de pruebas final abarca 16 casos centrados en los riesgos críticos de una aplicación que gestiona roles y comunidades independientes: acceso según el rol y la comunidad (verificando respuestas esperadas 404 y 403), bloqueos de usuario, validaciones, así como la eliminación y restauración en cascada. Todos los casos fueron superados con éxito.

Aún no existen pruebas automatizadas (véase [Limitaciones conocidas](#known-limitations)).

---

## CI (Integración Contínua)

Ante cada *push* o *pull request* en las ramas `main` o `develop`, GitHub Actions ejecuta dos flujos de trabajo (*workflows*):

- **linter:** verifica el estilo del código mediante Pint, Prettier y ESLint.
- **tests:** instala las dependencias y compila el *frontend* con Vite, lo que garantiza que el proyecto se construye sin errores. Incluye un paso para PHPUnit, el cual se activará una vez que se incorporen pruebas automatizadas.

---

## Despliegue

La aplicación se ejecuta en AWS: consta de un servidor web (Nginx y PHP-FPM) y una base de datos MySQL gestionada (Amazon RDS), la cual solo es accesible desde el servidor de la aplicación. Las actualizaciones se aplican mediante el script `deploy.sh`, que descarga el código, instala las dependencias, compila el *frontend*, ejecuta las migraciones y actualiza las cachés.

---

## Git workflow

- `main` para versiones estables, `develop` para integraciones, y 1 rama por tarea fusionada en `develop`
- Los commits siguen la convención [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`...)

---

## Limitaciones conocidas

- **Solo HTTP:** el prototipo es servido mediante HTTP, por lo que los datos viajan sin un encriptado. Por ello, los datos de la demo son ficticios. HTTPS será obligatorio antes del uso con usuarios reales
- **Hosting temporal:** Las sesiones AWS Academy Learner Lab expiran tras 4 horas, haciendo que el servidor se detenga
- **Sin tests automaticados:** la aplicación fue verificada manualmente
- **Detalles de corrección del test:** se pierden cuando la sesión expira o el usuario cierra sesión. Solo se guarda la nota.
- **Lectores de pantalla:** los mensajes de estado no se anuncian, porque no están marcados como regiones aria-live.

---

## Roadmap

Esta es la primera versión del proyecto. Las áreas de trabajo previstas son las siguientes:

- **Seguridad y preparación para producción:** HTTPS y un entorno de producción estable.
- **Depuración y pruebas:** conjunto de pruebas automatizadas.
- **Cuentas:** funcionalidades estándar de gestión de cuentas.
- **Usabilidad:** paginación, barra de búsqueda y filtros en los listados.
- **Experiencia de aprendizaje:** mejoras en los tests por tema y en el seguimiento del progreso.
- **Comunidad:** mayor interacción en el foro.
- **Ciclo de vida de los datos:** eliminación de cuentas controlada por el usuario y políticas de retención de datos.

---

## Autora

**Desirée Rueda Torres**

Proyecto final del CFGS en Desarrollo de Aplicaciones Web (DAW) en IES Al-Ándalus. Diseñado y desarrollado con Laravel, React, TypeScript e Inertia.js.

[Licencia](./LICENSE.md)
