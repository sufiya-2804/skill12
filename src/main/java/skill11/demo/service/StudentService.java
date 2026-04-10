package skill12.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import skill12.demo.model.Student;
import skill12.demo.repository.StudentRepository;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repo;

    public List<Student> getAll() {
        return repo.findAll();
    }

    public Student add(Student s) {
        return repo.save(s);
    }

    public Student update(Long id, Student s) {
        Student st = repo.findById(id).orElseThrow();
        st.setName(s.getName());
        st.setEmail(s.getEmail());
        st.setCourse(s.getCourse());
        return repo.save(st);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}