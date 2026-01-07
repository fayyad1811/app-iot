<?php

use App\Models\AlatElektromedis;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('can create an alat', function () {
    $payload = [
        'kode_alat' => 'ALAT-001',
        'nama_alat' => 'Monitor Jantung',
        'jenis_alat' => 'Monitor',
        'lokasi' => 'Ruangan A',
        'status' => 'aktif'
    ];

    $this->postJson('/api/alat', $payload)
        ->assertCreated()
        ->assertJsonFragment(['kode_alat' => 'ALAT-001']);

    $this->assertDatabaseHas('alat_elektromedis', ['kode_alat' => 'ALAT-001']);
});

it('can list alats', function () {
    AlatElektromedis::factory()->create([ 'kode_alat' => 'A1' ]);
    AlatElektromedis::factory()->create([ 'kode_alat' => 'A2' ]);

    $this->getJson('/api/alat')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

it('can update an alat', function () {
    $alat = AlatElektromedis::factory()->create([ 'nama_alat' => 'Old' ]);

    $this->putJson('/api/alat/'.$alat->id, ['nama_alat' => 'New'])
        ->assertOk()
        ->assertJsonFragment(['nama_alat' => 'New']);

    $this->assertDatabaseHas('alat_elektromedis', ['id' => $alat->id, 'nama_alat' => 'New']);
});

it('can delete an alat', function () {
    $alat = AlatElektromedis::factory()->create();

    $this->deleteJson('/api/alat/'.$alat->id)
        ->assertOk();

    $this->assertDatabaseMissing('alat_elektromedis', ['id' => $alat->id]);
});
