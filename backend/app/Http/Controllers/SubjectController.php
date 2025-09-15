<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Subject;
use Illuminate\Support\Facades\Auth;

class SubjectController extends Controller
{
    public function index()
    {
        return Subject::where('user_id', Auth::id())->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $subject = Subject::create([
            'name' => $request->name,
            'user_id' => Auth::id(),
        ]);

        return response()->json($subject, 201);
    }

    public function destroy(Request $request) 
    {
        $subject = Subject::where('id',$request->id)->delete();

        return true;
    }
}
