package com.kirthanaa.ems.service;

import com.kirthanaa.ems.dto.TaskRequest;
import com.kirthanaa.ems.entity.Employee;
import com.kirthanaa.ems.entity.Task;
import com.kirthanaa.ems.entity.TaskStatus;
import com.kirthanaa.ems.repository.EmployeeRepository;
import com.kirthanaa.ems.repository.TaskRepository;
import jakarta.persistence.Id;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;

    public String createTask(TaskRequest request){
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .dueDate(request.getDueDate())
                .status(TaskStatus.PENDING)
                .employee(employee)
                .build();

        taskRepository.save(task);

        return "Task Created Successfully";
    }

    public List<Task> getAllTasks(){
        return taskRepository.findAll();
    }

    public String updateTaskStatus(Long taskId, TaskStatus status){
        Task task = taskRepository.findById(taskId)
                .orElseThrow(()-> new RuntimeException("Task not found"));

        task.setStatus(status);

        taskRepository.save(task);

        return "Task Status Updated Successfully";
    }

    public String deleteTask(Long taskId){
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        taskRepository.delete(task);

        return "Task Deleted Successfully";
    }

    public List<Task> getTaskByEmployee(Long employeeId){
        return taskRepository.findByEmployeeId(employeeId);
    }
}
