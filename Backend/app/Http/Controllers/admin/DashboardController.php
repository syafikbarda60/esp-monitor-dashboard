<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        // Logic for the admin dashboard can be added here
        return response()->json(['message' => 'Welcome to the admin dashboard']);
    }
}
