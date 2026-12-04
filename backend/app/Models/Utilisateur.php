<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Utilisateur extends Authenticatable
{
    protected $table = 'utilisateur';

    public $timestamps = false;

    protected $fillable = ['email', 'mot_de_passe', 'role', 'nom', 'telephone'];

    protected $hidden = ['mot_de_passe'];

    protected function casts(): array
    {
        return ['mot_de_passe' => 'hashed'];
    }

    public function getAuthPassword()
    {
        return $this->mot_de_passe;
    }

    public function getAuthPasswordName()
    {
        return 'mot_de_passe';
    }

    public function getRememberTokenName()
    {
        return '';
    }
}
