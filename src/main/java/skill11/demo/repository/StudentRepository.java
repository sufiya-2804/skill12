package skill12.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import skill12.demo.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}