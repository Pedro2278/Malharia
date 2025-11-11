package com.vix.malharia;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class VixMalhariaApplication {
    public static void main(String[] args) {
        SpringApplication.run(VixMalhariaApplication.class, args);
    }

    @Override
    public String toString() {
        return "VixMalhariaApplication []";
    }
}
