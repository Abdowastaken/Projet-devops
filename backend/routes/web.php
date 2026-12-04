<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/csrf', fn () => response()->noContent());

Route::post('/inscription', [AuthController::class, 'register']);
Route::post('/connexion', [AuthController::class, 'login']);

Route::middleware('auth')->group(function () {
    Route::get('/utilisateur', [AuthController::class, 'me']);
    Route::post('/deconnexion', [AuthController::class, 'logout']);
});
