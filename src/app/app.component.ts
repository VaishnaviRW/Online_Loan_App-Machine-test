import { Component,  } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Online Loan App Machine Test';
  @ViewChild('LoanappForm') LoanappForm !: NgForm

  ononloansubmit(){
    if(this.LoanappForm.invalid){
      return this.LoanappForm.control.markAllAsTouched()
    }
    console.log(this.LoanappForm.value);
    this.LoanappForm.reset()
    
  }
}
function ViewChild(arg0: string): (target: AppComponent, propertyKey: "LoanappForm") => void {
  throw new Error('Function not implemented.');
}

