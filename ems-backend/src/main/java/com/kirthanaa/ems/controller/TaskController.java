package com.kirthanaa.ems.controller;

import com.kirthanaa.ems.dto.TaskRequest;
import com.kirthanaa.ems.entity.Task;
import com.kirthanaa.ems.entity.TaskStatus;
import com.kirthanaa.ems.repository.TaskRepository;
import com.kirthanaa.ems.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;
    private final TaskRepository taskRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public String createTask(@RequestBody TaskRequest request){
        return taskService.createTask(request);
    }

    @GetMapping
    public List<Task> getAllTasks(){
        return taskService.getAllTasks();
    }

    @PutMapping("/{taskId}/status")
    public String updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam TaskStatus status
    ){
        return taskService.updateTaskStatus(taskId,status);
    }

    @DeleteMapping("/{taskId}")
    public String deleteTask(@PathVariable Long taskId){
        return taskService.deleteTask(taskId);
    }

    @GetMapping("/employee/{employeeId}")
    public List<Task> getTasksByEmployee(
            @PathVariable Long employeeId
    ){
        return taskService.getTaskByEmployee(employeeId);
    }

    @GetMapping("/count")
    public long getTaskCount() {
        return taskRepository.count();
    }
}
