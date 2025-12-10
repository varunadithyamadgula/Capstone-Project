package com.example.demo.Repo;
import com.example.demo.Model.CuringLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CuringLogRepository extends JpaRepository<CuringLog, Integer> {
}
