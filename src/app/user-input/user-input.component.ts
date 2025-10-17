import { Component } from '@angular/core';    
import { FormsModule } from '@angular/forms';
import type { InputInvestment } from '../input-investment.model'; 

import { InvestmentCalculatorService } from '../investment-calculator.service';
@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  enteredInitialInvestment = '0';
  enteredAnnualInvestment = '0';
  enteredExpectedReturn = '0';
  enteredDuration = '0';

  constructor(private investmentCalculatorService: InvestmentCalculatorService) {}

  onSubmit(){
    this.investmentCalculatorService.CalculateInvestmentResults({
      initialInvestment: +this.enteredInitialInvestment,
      annualInvestment: +this.enteredAnnualInvestment,
      expectedReturn: +this.enteredExpectedReturn,
      duration: +this.enteredDuration,
    });
  }

  }




