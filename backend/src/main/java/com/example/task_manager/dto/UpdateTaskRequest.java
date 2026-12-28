package com.example.task_manager.dto;

import jakarta.validation.constraints.Size;

import com.example.task_manager.model.TaskStatus;

import jakarta.validation.constraints.*;

public record UpdateTaskRequest(


@NotBlank
@Size(max = 100,message = "Title can't exceed 100 characters")
String title,

@Size(max=500, message = "Description can't exceed 500 characters")
String Description,

@NotNull(message = "Task status is required")
TaskStatus status


) {
    
}
