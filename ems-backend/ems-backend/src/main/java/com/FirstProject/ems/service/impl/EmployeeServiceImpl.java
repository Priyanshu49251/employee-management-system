package com.FirstProject.ems.service.impl;

import com.FirstProject.ems.dto.EmployeeDto;
import com.FirstProject.ems.entity.Employee;
import com.FirstProject.ems.exception.ResourceNotFoundException;
import com.FirstProject.ems.mapper.EmployeeMapper;
import com.FirstProject.ems.repository.EmployeeRepository;
import com.FirstProject.ems.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee=employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long employeeId) {
       Employee employee=employeeRepository.findById(employeeId)
               .orElseThrow(()->new ResourceNotFoundException("Employee with the id: "+employeeId+" does not exist"));

       return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> employees=employeeRepository.findAll();
        return employees.stream()
                .map((employee)->EmployeeMapper.mapToEmployeeDto(employee))
                .toList();
    }

    @Override
    public EmployeeDto updateEmployee(Long employeeId,EmployeeDto updatedEmployee) {
        Employee employee=employeeRepository.findById(employeeId)
                .orElseThrow(()->new ResourceNotFoundException("Employee with the id: "+employeeId+" does not exist"));
        employee.setFirstName(updatedEmployee.getFirstName());
        employee.setLastName(updatedEmployee.getLastName());
        employee.setEmail(updatedEmployee.getEmail());
        employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public void deleteEmployee(Long employeeId) {
        Employee employee=employeeRepository.findById(employeeId)
                .orElseThrow(()->new ResourceNotFoundException("Employee with the id: "+employeeId+" does not exist"));
        employeeRepository.deleteById(employeeId);
    }
}
