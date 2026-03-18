package com.indore.entity;


import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "user_details")
//@RequiredArgsConstructor
public class User {


    private String accountHolderName;
    @Id
    private Integer accountNumber;
    private String accountType;
    private Double balance;
    private String branch;


}
