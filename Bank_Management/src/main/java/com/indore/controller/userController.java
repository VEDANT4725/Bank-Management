package com.indore.controller;

import com.indore.dto.BasicManagment;
import com.indore.entity.User;
import com.indore.dto.Transactiondto;
import com.indore.service.UserCrud;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/Bank")
@RequiredArgsConstructor
public class userController {

    @Autowired
    private final UserCrud userCrud;

    @PostMapping("/AddUser")
    public BasicManagment add(@RequestBody BasicManagment basicManagment){
        return userCrud.addUser(basicManagment);
    }
//
    @GetMapping("/getAll")
    public List<User> getAll(){
        return userCrud.getAll();
    }
//
    @GetMapping("/FetchById")
    public BasicManagment fetchById(@RequestParam int accountNumber){
        return userCrud.fetchById(accountNumber);
    }
//
    @DeleteMapping("/delete")
    public BasicManagment deleteById(@RequestParam int accountNumber){
        return userCrud.deleteById(accountNumber);
    }


    @PutMapping("/update/{accountNumber}")
    public User updateById(@PathVariable int accountNumber,
                                     @RequestBody User user){
        return userCrud.updateById(accountNumber,user);
    }

    @PostMapping("/deposit")
    public User deposit(@RequestBody Transactiondto transactiondto){
        return userCrud.deposit(transactiondto);
    }

    @PostMapping("/withdraw")
    public User withdrawl(@RequestBody Transactiondto transactiondto){
        return userCrud.withdrawl(transactiondto);
    }




}
