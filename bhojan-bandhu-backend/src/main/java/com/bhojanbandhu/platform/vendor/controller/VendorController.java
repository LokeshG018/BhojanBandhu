package com.bhojanbandhu.platform.vendor.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/vendor")
public class VendorController {

    @GetMapping("/dashboard")
    public String dashboard() {
        return "Welcome Vendor";
    }
}