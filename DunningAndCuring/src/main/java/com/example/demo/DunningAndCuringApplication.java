package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;
@EnableScheduling
@SpringBootApplication
public class DunningAndCuringApplication {

	public static void main(String[] args) {
		SpringApplication.run(DunningAndCuringApplication.class, args);
		System.out.println("Dunning and Curing Application Started...");
	}

}
