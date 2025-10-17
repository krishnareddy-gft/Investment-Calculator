import { Injectable, signal } from "@angular/core";
import type { InputInvestment } from "./input-investment.model";


@Injectable({
    providedIn: 'root'
})

export class InvestmentCalculatorService {
    resultData = signal<{year: number,
        interest: number,
        valueEndOfYear: number,
        annualInvestment: number,
        totalInterest: number,
        totalAmountInvested: number,
      }[] | undefined >(undefined)

    CalculateInvestmentResults(data: InputInvestment) {
    
        const {initialInvestment, annualInvestment, expectedReturn, duration} = data;
        const annualData = [];
        let currentInvestment = initialInvestment;
    
        for (let i = 0; i < duration; i++) {
          const year = i + 1; 
          let interestEarnedInYear = currentInvestment * (expectedReturn / 100);  
          let investmentValue = currentInvestment + interestEarnedInYear + annualInvestment;
          let totalInterest = investmentValue - (initialInvestment + annualInvestment * year);
          
          annualData.push({
            year: year,
            interest: interestEarnedInYear,
            valueEndOfYear: investmentValue,
            annualInvestment: annualInvestment,
            totalInterest: totalInterest,
            totalAmountInvested: initialInvestment + annualInvestment * year,
          });
          
          // Update current investment for next iteration
          currentInvestment = investmentValue;
        }
        this.resultData.set(annualData);

    }}