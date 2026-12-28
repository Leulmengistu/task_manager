package com.example.task_manager.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.task_manager.dto.CreateTaskRequest;
import com.example.task_manager.dto.TaskResponse;
import com.example.task_manager.dto.UpdateTaskRequest;
import com.example.task_manager.exception.TaskNotFoundException;
import com.example.task_manager.model.Task;
import com.example.task_manager.model.TaskStatus;
import com.example.task_manager.repository.TaskRepository;

import jakarta.transaction.Transactional;

@Service
public class TaskService {

    private final TaskRepository taskRepository;


    public TaskService(TaskRepository taskRepository){
        this.taskRepository = taskRepository;
    }


    @Transactional
    public TaskResponse create(CreateTaskRequest request){

        Task task = new Task(request.title(),request.description(),TaskStatus.TODO);

        Task savedTask = taskRepository.save(task);

        return mapToResponse(savedTask);
    }

    @Transactional
    public List<TaskResponse> getAll(){

        List<Task> tasks = taskRepository.findAll();

        return  tasks
                .stream()
                .map(this::mapToResponse)
                .toList();

    }


    @Transactional
    public TaskResponse getById(Long id){

        Task task = taskRepository.findById(id)
        .orElseThrow(()->
            new TaskNotFoundException("Task not found with ID "  + id)
        );

        return mapToResponse(task);

    }

    @Transactional
    public TaskResponse updateTask(UpdateTaskRequest request, Long id){
        
        Task task = taskRepository.findById(id)
        .orElseThrow(()->
            new TaskNotFoundException(
                "Task now found with ID: " + id
                )
        );

        task.setTitle(request.title());
        task.setDesciption(request.Description());
        task.setStatus(request.status());

        Task savedTask = taskRepository.save(task);

        return mapToResponse(savedTask);


    }


    public void deleteTask(Long id){

               Task task = taskRepository.findById(id)
                .orElseThrow(() ->
                        new TaskNotFoundException(
                                "Task not found with ID: " + id
                        )
                );

                taskRepository.delete(task);
    }



    private TaskResponse mapToResponse(Task task){

        return new TaskResponse(task.getId(),task.getTitle(),task.getDescription(),task.getStatus());
    }

    
}
