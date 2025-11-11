package com.vix.malharia.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "🚀 Servidor rodando! Bem-vindo à API da Vix Malharia!";
    }
}
