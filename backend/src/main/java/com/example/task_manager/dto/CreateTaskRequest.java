package com.example.task_manager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


public record CreateTaskRequest(

    @NotBlank(message = "Title can't be empty")
    @Size(max = 100, message = "Title can not be more than 100 characters")
    String title,

    @Size(max=500, message = "Description can not exceed 500 characters")
    String description
){}
