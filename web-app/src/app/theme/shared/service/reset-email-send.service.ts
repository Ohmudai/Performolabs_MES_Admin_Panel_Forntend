import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ResetEmailSend {
   sendForgotPasswordEmail(userEmail: string): Promise<void> {
    return emailjs.send(
      environment.EmailjsCred.serviceId,
      environment.EmailjsCred.templateId,
      { email: userEmail },   // template variables
      environment.EmailjsCred.publicKey
    ).then(() => {
    }).catch((err) => {
      throw err;  // re-throw to handle in component
    });
  }
  
}  
