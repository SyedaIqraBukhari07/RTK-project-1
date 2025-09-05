import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deposit, withdraw } from "./state/BankSlice"

function Bankapp(){
    const balance=useSelector((state)=>state.bank.balance)
    const dispatch=useDispatch()
    
    return(
    <>
    <h2>your balance is :
      {balance }</h2>
    <div className="box1">
   <button onClick={() => dispatch(deposit(50))}>Deposit </button>
   
    <br/>
      <button onClick={() => dispatch(withdraw(50))}>Withdraw</button>
      </div>
   </>)

}
export default Bankapp