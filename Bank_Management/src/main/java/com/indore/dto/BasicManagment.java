package com.indore.dto;

import lombok.Data;

@Data
public class BasicManagment {
    private String accountHolderName;
    private String accountNumber;
    private String accountType;
    private Double balance;
    private String branch;
}
