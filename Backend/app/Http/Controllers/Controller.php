<?php

namespace App\Http\Controllers;

use App\Models\DataSensor;
use Illuminate\Http\Request;
abstract class Controller
{
    // Ambil semua data
    public function index()
    {
        return DataSensor::all();
    }

    // Simpan data baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'waktu' => 'nullable|date',
            'ldr' => 'nullable|integer',
            'suhu' => 'nullable|numeric',
            'kelembaban' => 'nullable|integer',
            'soil' => 'nullable|integer',
            'tanah' => 'nullable|string|max:50',
        ]);

        $data = DataSensor::create($validated);
        return response()->json($data, 201);
    }

    // Tampilkan data berdasarkan id
    public function show($id)
    {
        return DataSensor::findOrFail($id);
    }

    // Update data
    public function update(Request $request, $id)
    {
        $data = DataSensor::findOrFail($id);
        $data->update($request->all());

        return response()->json($data);
    }

    // Hapus data
    public function destroy($id)
    {
        $data = DataSensor::findOrFail($id);
        $data->delete();

        return response()->json(['message' => 'Data deleted']);
    }
}