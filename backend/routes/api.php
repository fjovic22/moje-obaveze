<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\SubjectController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\DashboardController;

Route::middleware([
    'web',
    \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
])->group(function () {
    Route::get('/sanctum/csrf-cookie', fn () => response()->json(['csrf' => true]));
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

Route::middleware(['web', 'auth:sanctum'])->group(function () {

    Route::get('/user', fn (Request $request) => response()->json($request->user()));
    Route::put('/profile', [AuthController::class, 'update']);
    Route::put('/profile/password', [AuthController::class, 'changePassword']);

    Route::get('/subjects', [SubjectController::class, 'index']);
    Route::post('/subjects', [SubjectController::class, 'store']);
    Route::delete('/subjects/{id}', [SubjectController::class, 'destroy']);

    Route::get('/tasks', [TaskController::class, 'index']);
    Route::post('/tasks', [TaskController::class, 'store']);
    Route::delete('/tasks/{id}', [TaskController::class, 'destroy']);

    Route::get('/dashboard-summary', [DashboardController::class, 'summary']);
    Route::get('/upcoming-tasks', [DashboardController::class, 'upcomingTasks']);
    Route::get('/upcoming-exams', [DashboardController::class, 'upcomingExams']);
    Route::get('/today-schedule', [DashboardController::class, 'todaySchedule']);
});
