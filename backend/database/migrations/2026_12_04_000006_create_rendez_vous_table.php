<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rendez_vous', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained('client')->cascadeOnDelete();
            $table->foreignId('bien_id')->constrained('bien')->cascadeOnDelete();
            $table->enum('objectif', ['visiter', 'louer', 'acheter']);
            $table->date('date_dispo');
            $table->string('heure_approx', 20);
            $table->enum('statut', ['en_attente', 'accepte', 'refuse'])->default('en_attente');
            $table->timestamp('date_demande')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rendez_vous');
    }
};
