<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;

use App\Http\Middleware\EnsureIsAdmin;
use App\Http\Middleware\EnsureIsOpositor;
use App\Http\Middleware\EnsureOposicionModerada;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        // Alias de middleware
        $middleware->alias([ 
            'admin' => EnsureIsAdmin::class, 
            'opositor' => EnsureIsOpositor::class,
            'oposicion.moderada' => EnsureOposicionModerada::class,
        ]);

        // Usuarios no autenticados (guests) que intentan acceder a rutas protegidas 
        $middleware->redirectGuestsTo('/login');

        // Usuarios autenticados que intentan acceder a rutas para invitados (guests) 
        $middleware->redirectUsersTo('/dashboard');    

    })
    /**
     * withExceptions() recibe un objeto $exceptions (Illuminate\Foundation\Configuration\Exceptions), 
     * que gestiona el tratamiento de excepciones de toda la aplicación (códigos de error). 
     * Ese objeto ofrece varios métodos (report, render, respond).
     * 
     * https://laravel.com/framework/docs/12.x/errors
     */
    ->withExceptions(function (Exceptions $exceptions) {
        
        /**
         * respond() modifica la respuesta HTTP ya construida, sea cual sea la excepción.
         * 
         * @param Response respuesta que Laravel iba a enviar.
         * @param Throwable $exception excepción original (el mensaje de la policy 
         * correspondiente si tiene)
         * @param Request petición, necesaria para construir la respuesta de Inertia. 
         */
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
            return match ($response->getStatusCode()) {
                403 => Inertia::render('deny', [   
                    'status'  => 403,
                    'message' => $exception->getMessage() ?: 'No tienes permisos para esta página o acción.',

                    // toResponse() convierte la respuesta de Inertia en una respuesta HTTP normal.
                    // setStatusCode() mantiene 403. Sin él, saldría 200, los registros y el 
                    // navegador la tratarían como éxito.
                    // https://inertiajs.com/docs/v2/advanced/error-handling
                ])->toResponse($request)->setStatusCode(403),
                
                404 => Inertia::render('deny-as-not-found', [
                    'status'  => 404,
                    'message' => 'La página que buscas no pudo ser encontrada.',
                ])->toResponse($request)->setStatusCode(404),

                default => $response,
            };
        });
    })->create();