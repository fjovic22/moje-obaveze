<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\SubjectController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\DashboardController;

Route::post('/logout', function (Request $request) {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return response()->json(['message' => 'Logged out']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard-summary', [DashboardController::class, 'summary']);
    Route::get('/upcoming-tasks', [DashboardController::class, 'upcomingTasks']);
    Route::get('/upcoming-exams', [DashboardController::class, 'upcomingExams']);
    Route::get('/today-schedule', [DashboardController::class, 'todaySchedule']);
    Route::post('/tasks', [TaskController::class, 'store']);
});
