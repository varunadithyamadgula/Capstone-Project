package com.example.demo.Controller;
import com.example.demo.Model.CuringLog;
import com.example.demo.Service.CuringEngineService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/curing")
@CrossOrigin(origins = "http://localhost:5173")

public class CuringEngineController {

    private final CuringEngineService curingEngineService;

    public CuringEngineController(CuringEngineService curingEngineService) {
        this.curingEngineService = curingEngineService;
    }

    @PostMapping
    public String triggerCuringManually() {
        curingEngineService.processCuring();
        return "Curing process executed manually.";
    }

    @GetMapping("/logs")
    public List<CuringLog> getAllCuringLogs() {
        return curingEngineService.getAllLogs();
    }
}
