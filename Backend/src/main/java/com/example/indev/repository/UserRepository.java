 package com.example.indev.repository;

 import com.example.indev.domain.userAuth.User;
 import org.springframework.data.jpa.repository.JpaRepository;

 import java.util.List;
 import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Long>{
   Optional<User>findByEmail(String email);
   boolean existsByEmail(String email);
   boolean existsByName(String name);
   List<User> findAllByIdIn(List<Long > ids);
   Optional<User> findByName(String name);
}