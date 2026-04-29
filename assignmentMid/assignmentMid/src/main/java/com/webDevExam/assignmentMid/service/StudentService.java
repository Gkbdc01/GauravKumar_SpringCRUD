package com.webDevExam.assignmentMid.service;
import com.webDevExam.assignmentMid.model.Student;
import com.webDevExam.assignmentMid.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public String createStudent(Student student) {
        studentRepository.save(student);
        return "Student created successfully.";
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id);
    }

    public String updateStudent(Integer id, Student student) {
        studentRepository.update(id, student);
        return "Student updated successfully.";
    }

    public String deleteStudent(Integer id) {
        studentRepository.deleteById(id);
        return "Student deleted successfully.";
    }
}
