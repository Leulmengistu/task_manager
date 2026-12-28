package com.example.task_manager.dto;

import com.example.task_manager.model.TaskStatus;

public record TaskResponse(

Long id,
String title,
String description,
TaskStatus status

) {
    
}
