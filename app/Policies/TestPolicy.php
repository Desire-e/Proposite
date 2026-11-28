<?php

namespace App\Policies;

use App\Models\Test;
use App\Models\Pregunta;
use App\Models\OpcionRespuesta;
use App\Models\Usuario;
use Illuminate\Auth\Access\Response;

/**
 * Sirve para los modelos: 
 * Test, Pregunta y OpcionRespuesta
 */

class TestPolicy
{
    public function before(Usuario $usuario, string $ability): Response|null
    {
        if(!$usuario->esAdmin()) {
            return match ($ability) {
                'create', 'update', 'delete' => 
                    Response::deny('Solo los administradores pueden realizar esta acción.'),
                default => null,
            };
        }

        return null;
    }


    public function view(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): Response
    {
        return $this->visibleParaUsuario($usuario, $model)
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    
    /**
     * Solo administrador
     */
    public function create(Usuario $usuario): Response
    {
        return Response::allow();
    }

    public function update(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): Response
    {
        if (!$this->visibleParaUsuario($usuario, $model)) {
            return Response::denyAsNotFound();
        }

        return $model instanceof Test && $model->intentosTest()->exists()
            ? Response::deny('No se puede editar un test que ya han realizado usuarios.')
            : Response::allow();
    }

    public function delete(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): Response
    {
        return $this->visibleParaUsuario($usuario, $model)
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    // public function restore(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): Response
    // {
    //     return Response::deny('Solo los administradores pueden realizar esta acción.');
    // }

    // public function forceDelete(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): Response
    // {
    //     return Response::deny('Solo los administradores pueden realizar esta acción.');
    // }


    private function visibleParaUsuario(Usuario $usuario, Test|OpcionRespuesta|Pregunta $model): bool
    {
        $oposicionId = $usuario->comunidad()->id;

        // Admin: ve también eliminados de su oposición moderada
        if ($usuario->esAdmin()) return $this->oposicionConEliminados($model) === $oposicionId;
        

        // Opositor: nada eliminado, ni el elemento ni ningún padre
        if ($model->trashed()) return false;


        $oposicionModelo = match (true) {
            $model instanceof Test => $model->temario?->oposicion_id,
            $model instanceof Pregunta => $model->test?->temario?->oposicion_id,
            default => $model->pregunta?->test?->temario?->oposicion_id,
        };

        return $oposicionModelo === $oposicionId;
    }


    /**
     * Oposición del elemento incluyendo padres eliminados (solo admin)
     */
    private function oposicionConEliminados(Test|OpcionRespuesta|Pregunta $model): int|string|null
    {
        $test = match (true) {
            $model instanceof Test => $model,
            $model instanceof Pregunta => $model->test()->withTrashed()->first(),
            default => $model->pregunta()->withTrashed()->first()
                ?->test()->withTrashed()->first(),
        };

        return $test?->temario()->withTrashed()->value('oposicion_id');
    }
}
