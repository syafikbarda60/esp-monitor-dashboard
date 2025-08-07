<?php

use App\Http\Controllers\admin\Dashboard;
use App\Http\Controllers\admin\DashboardController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

// Authentication routes
Route::post('/authenticate', [AuthController::class, 'authenticate']);

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

//protected routes
route::group(['middleware' => 'auth:sanctum'], function () {
    // Route::get('/user', function (Request $request) {
    //     return $request->user();
    // });
    Route::get('/logout', [AuthController::class, 'logout']);
    Route::get('dashboard', [DashboardController::class, 'index']);
});

