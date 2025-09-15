<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;

class TaskController extends Controller
{
    public function index()
    {
        return Task::where('user_id', auth()->id())->with('subject')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required',
            'description' => 'nullable',
            'due_date' => 'required|date',
            'subject_id' => 'required|exists:subjects,id',
            'type' => 'required|in:task,class,exam,colloquium',
        ]);

        $data['user_id'] = auth()->id();

        return Task::create($data);
    }

    public function destroy($id)
    {
        $task = Task::where('user_id', auth()->id())->findOrFail($id);
        $task->delete();

        return response()->json(['message' => 'Obrisano']);
    }
}
