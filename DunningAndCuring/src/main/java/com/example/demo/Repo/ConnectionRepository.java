package com.example.demo.Repo;
import com.example.demo.Model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface ConnectionRepository extends JpaRepository<Connection, Integer> {
	  List<Connection> findByCustomer_Id(int id);}

