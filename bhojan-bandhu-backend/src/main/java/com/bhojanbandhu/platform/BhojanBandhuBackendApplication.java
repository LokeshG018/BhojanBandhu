package com.bhojanbandhu.platform;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.web.config.EnableSpringDataWebSupport;

import static org.springframework.data.web.config.EnableSpringDataWebSupport.PageSerializationMode.VIA_DTO;

@SpringBootApplication
@EnableSpringDataWebSupport(pageSerializationMode = VIA_DTO)
public class BhojanBandhuBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BhojanBandhuBackendApplication.class, args);
	}

}
