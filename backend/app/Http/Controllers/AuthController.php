<?php

namespace App\Http\Controllers;

use App\Models\Utilisateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'nom' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:150', 'unique:utilisateur,email'],
            'telephone' => ['required', 'string', 'max:20'],
            'cin' => ['required', 'string', 'max:20', 'unique:client,cin'],
            'date_naissance' => ['required', 'date', 'before:today'],
            'mot_de_passe' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        // L'inscription publique crée uniquement des clients : les comptes agence sont créés autrement.
        $utilisateur = DB::transaction(function () use ($data) {
            $utilisateur = Utilisateur::create([
                'nom' => $data['nom'],
                'email' => $data['email'],
                'telephone' => $data['telephone'],
                'mot_de_passe' => $data['mot_de_passe'],
                'role' => 'client',
            ]);

            DB::table('client')->insert([
                'id' => $utilisateur->id,
                'cin' => $data['cin'],
                'date_naissance' => $data['date_naissance'],
            ]);

            return $utilisateur;
        });

        Auth::login($utilisateur);
        $request->session()->regenerate();

        return response()->json($utilisateur, 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'mot_de_passe' => ['required', 'string'],
        ]);

        if (! Auth::attempt(['email' => $data['email'], 'password' => $data['mot_de_passe']])) {
            return response()->json(['message' => 'Email ou mot de passe incorrect.'], 401);
        }

        $request->session()->regenerate();

        return response()->json(Auth::user());
    }

    public function me()
    {
        return response()->json(Auth::user());
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }
}
