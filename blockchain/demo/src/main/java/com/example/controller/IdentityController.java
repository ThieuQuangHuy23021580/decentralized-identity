package com.example.controller;

import com.example.dto.LoginRequest;
import com.example.dto.PermissionRequest;
import com.example.dto.RegisterRequest;
import com.example.model.UserInfo;
import com.example.service.BlockchainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class IdentityController {

    @Autowired
    private BlockchainService blockchainService;

    /**
     * Kiểm tra kết nối backend
     */
    @GetMapping("/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Blockchain backend connected!");
        response.put("contractAddress", blockchainService.getContractAddress());
        return response;
    }

    /**
     * Đăng nhập - kiểm tra danh tính trên blockchain
     */
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String address = request.getAddress();
            if (address == null || address.isEmpty()) {
                response.put("success", false);
                response.put("message", "Address is required");
                return ResponseEntity.badRequest().body(response);
            }

            // Kiểm tra có thể đăng nhập
            boolean canLogin = blockchainService.canLogin(address);
            
            if (canLogin) {
                // Lấy thông tin người dùng
                UserInfo userInfo = blockchainService.getUser(address);
                boolean isAdmin = blockchainService.isAdmin(address);
                
                response.put("success", true);
                response.put("message", "Login successful");
                response.put("user", userInfo);
                response.put("isAdmin", isAdmin);
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "User not verified or inactive. Please contact admin.");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Login failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Lấy thông tin người dùng
     */
    @GetMapping("/user/{address}")
    public ResponseEntity<Map<String, Object>> getUser(@PathVariable String address) {
        Map<String, Object> response = new HashMap<>();
        try {
            UserInfo userInfo = blockchainService.getUser(address);
            boolean isAdmin = blockchainService.isAdmin(address);
            
            response.put("success", true);
            response.put("user", userInfo);
            response.put("isAdmin", isAdmin);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Kiểm tra quyền của người dùng
     */
    @GetMapping("/user/{address}/permission/{permission}")
    public ResponseEntity<Map<String, Object>> checkPermission(
            @PathVariable String address, 
            @PathVariable String permission) {
        Map<String, Object> response = new HashMap<>();
        try {
            boolean hasPermission = blockchainService.hasPermission(address, permission);
            
            response.put("success", true);
            response.put("hasPermission", hasPermission);
            response.put("permission", permission);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Kiểm tra người dùng đã đăng ký chưa
     */
    @GetMapping("/user/{address}/registered")
    public ResponseEntity<Map<String, Object>> isRegistered(@PathVariable String address) {
        Map<String, Object> response = new HashMap<>();
        try {
            boolean registered = blockchainService.isRegistered(address);
            
            response.put("success", true);
            response.put("registered", registered);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Kiểm tra địa chỉ có phải admin không
     */
    @GetMapping("/admin/{address}")
    public ResponseEntity<Map<String, Object>> isAdmin(@PathVariable String address) {
        Map<String, Object> response = new HashMap<>();
        try {
            boolean admin = blockchainService.isAdmin(address);
            
            response.put("success", true);
            response.put("isAdmin", admin);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Đặt địa chỉ contract (dùng sau khi deploy)
     */
    @PostMapping("/contract/address")
    public ResponseEntity<Map<String, Object>> setContractAddress(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String address = request.get("address");
            if (address == null || address.isEmpty()) {
                response.put("success", false);
                response.put("message", "Contract address is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            blockchainService.setContractAddress(address);
            response.put("success", true);
            response.put("message", "Contract address updated");
            response.put("contractAddress", address);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}
