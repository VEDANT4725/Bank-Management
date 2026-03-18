package com.indore.service;

import com.indore.dto.BasicManagment;
import com.indore.dto.Transactiondto;
import com.indore.entity.User;
import com.indore.repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserCrud {

    @Autowired
    private final UserRepo userRepo;

    //addAccount
    public BasicManagment addUser(BasicManagment basicManagment){
        User user = new User();
            user.setAccountHolderName(basicManagment.getAccountHolderName());
            user.setAccountNumber(Integer.parseInt(String.valueOf(Integer.parseInt(basicManagment.getAccountNumber()))));
            user.setAccountType(basicManagment.getAccountType());
            user.setBalance(basicManagment.getBalance());
            user.setBranch(basicManagment.getBranch());

            User usersaved= userRepo.save(user);

        BasicManagment response = new BasicManagment();

        response.setAccountHolderName(usersaved.getAccountHolderName());
        response.setAccountNumber((String.valueOf(usersaved.getAccountNumber())));
        response.setAccountType(usersaved.getAccountType());
        response.setBalance(usersaved.getBalance());
        response.setBranch(usersaved.getBranch());

        return response;

    }

//    FetchAll
    public List<User> getAll(){
        return userRepo.findAll();
    }


    //delete by accountnumber

    public BasicManagment deleteById(int accountNumber){

        User user = userRepo.findById(accountNumber)
                .orElseThrow(() -> new RuntimeException("User not found"));

       userRepo.delete(user);
        BasicManagment response = new BasicManagment();

        response.setAccountHolderName(user.getAccountHolderName());
        response.setAccountNumber(String.valueOf(user.getAccountNumber()));
        response.setAccountType(user.getAccountType());
        response.setBalance(user.getBalance());
        response.setBranch(user.getBranch());

        return response;
    }

    //update the data

    public User updateById(int accountNumber, User updatedData){
        User user = userRepo.findById(accountNumber).orElseThrow(() -> new RuntimeException("id not found"));

        user.setAccountHolderName(updatedData.getAccountHolderName());
        user.setAccountType(updatedData.getAccountType());
        user.setBranch(updatedData.getBranch());
        user.setBalance(updatedData.getBalance());

        return userRepo.save(user);



    }

    //fetch by accountnumber

    public BasicManagment fetchById(int accountNumber){

        User user = userRepo.findById(accountNumber)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BasicManagment response = new BasicManagment();

        response.setAccountHolderName(user.getAccountHolderName());
        response.setAccountNumber(String.valueOf(user.getAccountNumber()));
        response.setAccountType(user.getAccountType());
        response.setBalance(user.getBalance());
        response.setBranch(user.getBranch());

        return response;
    }

    //deposit logic

    public User deposit(Transactiondto transactiondto){

        User user = userRepo.findById(transactiondto.getAccountNumber()).orElseThrow(() -> new RuntimeException("id not found exception"));

        user.setBalance(user.getBalance() + transactiondto.getAmount());
        return userRepo.save(user);

    }

    //withdrawl

    public User withdrawl(Transactiondto transactiondto){
        User user = userRepo.findById(transactiondto.getAccountNumber()).orElseThrow(() -> new RuntimeException("id not found exception"));

        if(user.getBalance() < transactiondto.getAmount()){
            throw new RuntimeException("invalid amount to withdrawl");
        }

        user.setBalance(user.getBalance() - transactiondto.getAmount());
        return userRepo.save(user);
    }
}
