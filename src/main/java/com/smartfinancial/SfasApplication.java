package com.smartfinancial;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;


@SpringBootApplication
@EnableScheduling
public class SfasApplication {

	public static void main(String[] args) {
		SpringApplication.run(SfasApplication.class, args);
	}

}
