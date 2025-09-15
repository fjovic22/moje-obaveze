<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = ['title', 'description', 'due_date', 'subject_id', 'user_id', 'type'];

    public function subject()
    {
        return $this->belongsTo(Subject::class);
    }
}
