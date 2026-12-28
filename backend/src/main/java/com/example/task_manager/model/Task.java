package com.example.task_manager.model;

import jakarta.persistence.*;

@Entity
@Table(name = "Tasks")
public class Task {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length=100)
    private String title;


    @Column(length = 100)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status = TaskStatus.TODO;

    
    public Task(){}

    public Task(String title, String description, TaskStatus status){
        this.title = title;
        this.description = description;
        this.status = status;
    }


    public Long getId(){
        return id;
    }

    public void setId(Long id){
        this.id = id;

    }

    public void setTitle(String title){
        this.title = title;
    }

    public String getTitle(){
        return title;
    }

    public String getDescription(){
        return description;
    }

    public void setDesciption(String description){
        this.description = description;
    }

    public TaskStatus getStatus(){
        return status;
    }

    public void setStatus(TaskStatus status){
        this.status = status;
    }

    






}
