<?php

namespace Database\Factories;

use App\Models\AlatElektromedis;
use Illuminate\Database\Eloquent\Factories\Factory;

class AlatElektromedisFactory extends Factory
{
    protected $model = AlatElektromedis::class;

    public function definition()
    {
        return [
            'kode_alat' => 'KODE-' . $this->faker->unique()->bothify('??#'),
            'nama_alat' => $this->faker->words(2, true),
            'jenis_alat' => $this->faker->randomElement(['Monitor','Pompa','Defibrillator']),
            'lokasi' => $this->faker->city,
            'status' => $this->faker->randomElement(['aktif','nonaktif']),
        ];
    }
}
