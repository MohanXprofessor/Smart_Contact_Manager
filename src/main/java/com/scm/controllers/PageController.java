package com.scm.controllers;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;



@Controller
public class PageController {

    @RequestMapping("/home")
    public String home(Model model){
        //Sending data to view templates
        model.addAttribute("title","Smart-Contact-Manager");
        return "index";
    }

}
