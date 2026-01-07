<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('alat_elektromedis')) {
            // If table is missing, create it with full schema
            Schema::create('alat_elektromedis', function (Blueprint $table) {
                $table->id();
                $table->string('kode_alat', 50)->unique();
                $table->string('nama_alat', 100);
                $table->string('jenis_alat', 50);
                $table->string('lokasi', 100);
                $table->enum('status', ['aktif', 'nonaktif'])->default('aktif');
                $table->timestamps();
            });
            return;
        }

        Schema::table('alat_elektromedis', function (Blueprint $table) {
            if (!Schema::hasColumn('alat_elektromedis', 'kode_alat')) {
                $table->string('kode_alat', 50)->unique()->after('id');
            }
            if (!Schema::hasColumn('alat_elektromedis', 'nama_alat')) {
                $table->string('nama_alat', 100)->after('kode_alat');
            }
            if (!Schema::hasColumn('alat_elektromedis', 'jenis_alat')) {
                $table->string('jenis_alat', 50)->after('nama_alat');
            }
            if (!Schema::hasColumn('alat_elektromedis', 'lokasi')) {
                $table->string('lokasi', 100)->after('jenis_alat');
            }
            if (!Schema::hasColumn('alat_elektromedis', 'status')) {
                $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->after('lokasi');
            }
            if (!Schema::hasColumn('alat_elektromedis', 'created_at')) {
                $table->timestamps();
            }
        });
    }

    public function down(): void
    {
        Schema::table('alat_elektromedis', function (Blueprint $table) {
            if (Schema::hasColumn('alat_elektromedis', 'status')) {
                $table->dropColumn('status');
            }
            if (Schema::hasColumn('alat_elektromedis', 'lokasi')) {
                $table->dropColumn('lokasi');
            }
            if (Schema::hasColumn('alat_elektromedis', 'jenis_alat')) {
                $table->dropColumn('jenis_alat');
            }
            if (Schema::hasColumn('alat_elektromedis', 'nama_alat')) {
                $table->dropColumn('nama_alat');
            }
            if (Schema::hasColumn('alat_elektromedis', 'kode_alat')) {
                $table->dropColumn('kode_alat');
            }
        });
    }
};