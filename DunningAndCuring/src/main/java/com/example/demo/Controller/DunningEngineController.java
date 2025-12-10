// DunningController.java
package com.example.demo.Controller;

import com.example.demo.Service.DunningEngineService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dunning")
@CrossOrigin(origins = "http://localhost:5173")
public class DunningEngineController {

    private final DunningEngineService dunningEngineService;

    public DunningEngineController(DunningEngineService dunningEngineService) {
        this.dunningEngineService = dunningEngineService;
    }

    @PostMapping("/run")
    public String runDunningManually() {
        dunningEngineService.processDunning();
        return "✅ Dunning process executed successfully!";
    }
}
