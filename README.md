# Proposite

[README.md en español ](./README.es.md)

Social network for people preparing for Spain's public service exams (*oposiciones*). Each oposición has its own moderated community where candidates (*opositores*) share questions in a forum, follow the official syllabus, and practise with tests that are graded automatically.

Final project of the Higher Vocational Training in Web Application Development (DAW), built with **Laravel 12**, **React 19**, **TypeScript** and **Inertia.js**, and deployed on **AWS**.

> The user interface is in Spanish, as the app is aimed at candidates in Spain.

![Proposite screenshot](./landing-page-capt.png)

---

## Demo

The app was deployed on AWS Academy Learner Lab for the project defence. That environment stops the server when the lab session ends, so there is no permanent public demo yet. In the meantime, you can view the website with this demo video, or you can run the project locally by following the steps below.

[Video de la demo](https://youtu.be/16SvpM81S5w)

---

## Features

This is the first version of Proposite. Email verification, password recovery, file uploads and payments are out of its scope (see [Roadmap](#roadmap)).

### For opositores
- **Exam communities:** each user joins one community based on the official exam which they want to take, when signing up. The demo includes two, with their official syllabus from the BOE (Spain's Official State Gazette): *Auxiliar Administrativo del Estado* and *Policía Nacional (Escala Básica)*
- **Forum:** text posts, comments, and a "Me sirvió" (translated literally as *it helped me* or *helpful*) button, similar to a like
- **Syllabus:** topics grouped by block, with links to the related legislation, and a personal checklist to mark topics as studied
- **Practice tests:** multiple-choice tests per topic, with recommended duration, best score and ranking in the community. They are graded on the server out of 10, and the result shows every question with the chosen and the correct answer
- **Profile:** tests taken and passed, average score, strongest topic, syllabus progress and recent forum activity. Opositores can also see the profiles of other members of their community
- **Reports:** users can report posts, comments or other users of their community, once per item and never their own content
- **Avatars** generated from the user's initials, without storing images

### For administrators
- **Community moderation:** the administrator chooses which community to moderate. The choice is kept between sessions and can be changed from the panel
- **Read-only access:** administrators can browse the forum, syllabus and tests of their community, and take tests without saving the result, but cannot post, comment, react or report
- **Admin panel:** pending reports, with actions to dismiss them, delete the content or ban the author
- **User management:** ban a user and restore their account, together with the content removed with it
- **Content management:** delete posts and comments; create, edit and delete tests (5 to 15 questions, 3 or 4 options each); and add, edit or delete the resources of each topic. A test can only be edited if no candidate has taken it yet

### General
- Single-page application: navigation without full page reloads
- Role-based access (candidate and administrator)
- Server-side validation, with errors shown next to each field in Spanish
- Responsive design, tested on desktop and on a real mobile device

---

## Tech Stack
- **Backend:** PHP 8.2+ and Laravel 12
- **Frontend:** React 19 and TypeScript 5.7
- **Server–client bridge:** Inertia.js 2, and Ziggy to use Laravel routes in React
- **Styling:** Tailwind CSS 4, with Radix UI components and Lucide icons
- **Starting point:** official Laravel 12 React starter kit
- **Language:** `laravel-lang/common` (Laravel messages in Spanish)
- **Database:** MySQL
- **Bundler:** Vite
- **Code quality:** Laravel Pint, ESLint and Prettier
- **CI:** GitHub Actions
- **Hosting:** AWS EC2 (Ubuntu, Nginx and PHP-FPM) and Amazon RDS for MySQL
- **Version Control:** Git + GitHub

Exact versions in [`composer.json`](./composer.json) and [`package.json`](./package.json).

---

## Getting Started

### Requirements

- PHP 8.2+
- Composer
- Node.js and npm
- MySQL
- Git

### Steps to run in a local environment

1. Clone repository and install dependencies.

```bash
git clone https://github.com/Desire-e/Proposite.git
cd Proposite

composer install
npm install
```

2. Configure environment variables and generate app key.

```bash
cp .env.example .env
php artisan key:generate
```

> `.env.production.example` is a production template. For local development, copy `.env.example`.

> **Important:** `ADMIN_PASSWORD` and `DEMO_PASSWORD` are the passwords of the demo accounts. Without them, the demo data is not loaded. They are never stored in the code, because the repository is public, and they are read through `config/demo.php`, since `env()` returns `null` outside config files when the config cache is enabled.

3. Create an empty database called `proposite` (for example, from phpMyAdmin). Then, run the migrations and seed the database with the demo data.

```bash
php artisan migrate --seed
```

4. Run the app in two terminals:

```bash
php artisan serve
```

```bash
npm run dev
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Demo data

The seeders fill the database with realistic content, and they can be run again without duplicating data:

- **Official data:** 2 oposiciones, 73 syllabus topics published by the BOE, and 118 resources linking to the consolidated legislation on the BOE website
- **Own tests:** 16 tests with 100 questions, written from the linked legislation. They are not official exam questions
- **Random data:** 30 candidates, posts, comments, "Me sirvió" reactions, test attempts, studied topics, reports, and one banned user per community. Names are made up and emails use the `example.com` domain

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@example.com` | `ADMIN_PASSWORD` |
| Opositor (*Auxiliar Administrativo*) | `lucia.romero@example.com` | `DEMO_PASSWORD` |
| Opositor (*Policía Nacional*) | `daniel.ortega@example.com` | `DEMO_PASSWORD` |

---

## Project structure

```text
app/
    Enums/              # Roles, report states and reportable types
    Http/
        Controllers/    # Candidate controllers
            Admin/      # Administrator controllers
            Auth/       # Login and registration
        Middleware/     # Role checks and moderated community
        Requests/       # Form validation (Form Requests)
    Models/             # Eloquent models
    Policies/           # Authorization rules per model
    Services/           # Business logic (grading, profile stats, admin panel...)
database/
    migrations/
    seeders/            # Official syllabus and demo data
resources/js/
    components/         # Shared React components
        ui/             # Generic components, without business logic
        admin/ foro/ temario/ tests/   # Components of each section
    hooks/              # Custom hooks
    layouts/            # App and auth layouts
    lib/                # Helper functions
    pages/              # Inertia pages
    types/              # Shared TypeScript types of the models
routes/
    web.php             # Routes grouped by role
    auth.php            # Login, registration and logout
deploy.sh               # Update script for the production server
```

Folder and class names are in Spanish, following the language of the app (e.g. `temario` = syllabus, `opositor` = candidate, `reporte` = report).

---

## Technical decisions

- **Monolith with Inertia.js instead of a separate REST API:** a React SPA with a Laravel REST API would have meant duplicating work and debugging in a short timeframe. Inertia keeps routing, validation and authorization in Laravel while each page is a React component. Livewire was also considered, but it would not take advantage of React
- **Thin controllers and a Services layer:** controllers receive the request and return the page, while the logic (test grading, profile stats, admin panel data) lives in `app/Services` and is shared between controllers
- **Middleware and Policies instead of a permissions package:** middlewares for control access to routes, and Policies per model to control each action. With only two roles, a package like Spatie Permission was not needed
- **404 or 403 on purpose:** content from another community, or deleted content, returns 404, so it "does not exist" for that user. Content that exists but that the user is not allowed to change returns 403
- **Reversible deletes:** banning a user or deleting content is a soft delete that cascades to its dependants through Eloquent model events. Restoring brings back only the dependants deleted at the same time or later, not the ones removed earlier for another reason
- **Polymorphic reports:** a report can point to a post, a comment or a user, with short aliases (`enforceMorphMap`) and a unique constraint so the same user cannot report the same item twice
- **Separate field for the moderated community:** administrators store it in `oposicion_moderada_id` instead of `oposicion_id`, so they are never counted as members of a community
- **Test correction in the session:** only the score is stored in the database. The detailed correction is kept in the session, so the result page can be reloaded without an extra table
- **Protected fields:** some fields are not mass assignable, so a request cannot change them

---

## Testing

Testing was done manually, in local and in production, on desktop and on a real mobile device. The final test plan covers 16 cases focused on the highest risks of an app with roles and separate communities: access by role and community (expected 404 and 403 responses), bans, validations, and cascade delete and restore. All cases passed.

There are no automated tests yet (see [Known limitations](#known-limitations)).

---

## CI

On every push or pull request to `main` and `develop`, GitHub Actions runs two workflows:

- **linter:** checks code style with Pint, Prettier and ESLint
- **tests:** installs the dependencies and builds the frontend with Vite, which confirms the project builds without errors. It includes a PHPUnit step that will run once automated tests are added

---

## Deployment

The app runs on AWS: a web server (Nginx and PHP-FPM) and a managed MySQL database (Amazon RDS) that is only reachable from the application server. Updates are applied with `deploy.sh`, which pulls the code, installs dependencies, builds the frontend, runs migrations and refreshes the caches.

---

## Git workflow

- `main` for stable versions, `develop` for integration, and one branch per task merged into `develop`
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`...)

---

## Known limitations

- **HTTP only:** the prototype is served over HTTP, so data travels unencrypted. That is why the demo data is fictitious. HTTPS is required before real use
- **Temporary hosting:** AWS Academy Learner Lab sessions expire after about four hours, and the server stops when they do
- **No automated tests:** the app was verified manually
- **Test correction detail:** it is lost when the session expires or the user logs out. Only the score is kept
- **Screen readers:** status messages on the post page are not announced, because they are not marked as `aria-live` regions

---

## Roadmap

This is the first version of the project. Planned areas of work:

- **Security and production readiness:** HTTPS and a stable production environment
- **Debug and tests:** automated test suite
- **Accounts:** standard account management features
- **Usability:** pagination, search bar and filters in lists
- **Learning experience:** improvements to practice tests and progress tracking
- **Community:** richer interaction in the forum
- **Data lifecycle:** user-controlled account deletion and data retention policies

---

## Author

**Desirée Rueda Torres**

Final project of the Higher Vocational Training in Web Application Development (DAW) at IES Al-Ándalus. Designed and developed with Laravel, React, TypeScript and Inertia.js.

[License](./LICENSE.md)