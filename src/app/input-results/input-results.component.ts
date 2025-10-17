import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';   
import { CurrencyPipe } from '@angular/common';
import { InvestmentCalculatorService } from '../investment-calculator.service';
@Component({
  selector: 'app-input-results',
  standalone: true,
  imports: [CommonModule],
  providers: [CurrencyPipe],
  templateUrl: './input-results.component.html',
  styleUrl: './input-results.component.css'
})
export class InputResultsComponent {

constructor(private investmentCalculatorService: InvestmentCalculatorService) {}

get results() {
    return this.investmentCalculatorService.resultData();
  }
}


