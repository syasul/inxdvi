<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // Honeypot spam protection: silently accept bots without storing
        if ($request->filled('website_url')) {
            return response()->json([
                'message' => 'Terima kasih! Permintaan konsultasi Anda sudah kami terima.',
            ], 200);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'business_type' => ['required', 'string', 'min:2', 'max:120'],
            'need' => ['required', 'string', 'min:5', 'max:1000'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'name.min' => 'Nama minimal 2 karakter.',
            'business_type.required' => 'Jenis usaha wajib diisi.',
            'need.required' => 'Ceritakan singkat kebutuhan Anda.',
            'need.min' => 'Kebutuhan minimal 5 karakter agar tim kami bisa memahami konteksnya.',
        ]);

        Lead::create([
            'name' => $validated['name'],
            'business_name' => $validated['business_type'],
            'interest' => 'Konsultasi Website / Aplikasi',
            'message' => $validated['need'],
            'phone_number' => '-',
            'status' => 'new',
        ]);

        return response()->json([
            'message' => 'Terima kasih! Permintaan konsultasi Anda berhasil dikirim. Tim kami akan segera menindaklanjuti.',
        ], 201);
    }
}
