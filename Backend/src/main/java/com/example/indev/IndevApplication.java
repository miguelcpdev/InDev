package com.example.indev;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class IndevApplication {

	public static void main(String[] args) {
		SpringApplication.run(IndevApplication.class, args);
	}

}
