<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\Subject;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function summary()
    {
        $userId = auth()->id();

        $totalTasks = Task::where('user_id', $userId)->count();
        $totalSubjects = Subject::where('user_id', $userId)->count();

        $types = ['task', 'exam', 'class', 'colloquium'];
        $tasksByTypeRaw = Task::where('user_id', $userId)
            ->selectRaw('type, COUNT(*) as count')
            ->groupBy('type')
            ->pluck('count', 'type');

        $tasksByType = [];
        foreach ($types as $type) {
            $tasksByType[$type] = $tasksByTypeRaw[$type] ?? 0;
        }

        $nextTask = Task::where('user_id', $userId)
            ->whereDate('due_date', '>=', Carbon::now())
            ->orderBy('due_date')
            ->first();

        $tasksToday = Task::where('user_id', $userId)
            ->whereDate('due_date', Carbon::today())
            ->count();

        return response()->json([
            'total_tasks' => $totalTasks,
            'total_subjects' => $totalSubjects,
            'tasks_by_type' => $tasksByType,
            'next_task' => $nextTask,
            'tasks_today' => $tasksToday,
        ]);
    }

    public function upcomingTasks()
    {
        return Task::where('user_id', auth()->id())
            ->where('type', 'task')
            ->whereDate('due_date', '>=', now())
            ->orderBy('due_date')
            ->limit(5)
            ->get();
    }

    public function upcomingExams()
    {
        return Task::where('user_id', auth()->id())
            ->where('type', 'exam')
            ->whereDate('due_date', '>=', now())
            ->orderBy('due_date')
            ->limit(5)
            ->get();
    }

    public function todaySchedule()
    {
        return Task::where('user_id', auth()->id())
            ->where('type', 'class')
            ->whereDate('due_date', now())
            ->orderBy('due_date')
            ->get();
    }
}
