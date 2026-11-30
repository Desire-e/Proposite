<?php

namespace App\Policies;

use App\Models\IntentoTest;
use App\Models\Test;
use App\Models\Usuario;
use Illuminate\Auth\Access\Response;

class IntentoTestPolicy
{        
    public function view(Usuario $usuario, IntentoTest $intentoTest): Response
    {
        return $this->visibleParaUsuario($usuario, $intentoTest)
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    public function create(Usuario $usuario, Test $test): Response
    {
        return $this->visibleParaUsuario($usuario, $test)
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    /**
     * Opositor: solo puede ver sus propios intentos, en su oposición, y de tests no eliminados
     * Admin: solo puede ver sus propios intentos, en la oposición que modera
     */
    private function visibleParaUsuario(Usuario $usuario, IntentoTest|Test $model): bool
    {
        $oposicionId = $usuario->comunidad()->id;

        if ($model->trashed()) return false;

        return match (true) {
            $model instanceof Test => $oposicionId === $model->temario->oposicion_id,
            default => $usuario->id === $model->usuario_id
                && $oposicionId === $model->test->temario->oposicion_id,
        };
    }
}
