import { Component, inject } from '@angular/core';
import { DataService } from '../services/data-service';
import { Observable, Observer } from 'rxjs';
import { UserAccount } from '../interfaces/user-account';
import { AsyncPipe } from '@angular/common';
import { AccountCreationData } from '../interfaces/account-creation-data';

@Component({
  selector: 'app-data-display',
  imports: [AsyncPipe],
  templateUrl: './data-display.html',
  styleUrl: './data-display.less',
})
export class DataDisplay {
  private readonly dataService: DataService = inject(DataService);

  private readonly operationObserver: Observer<UserAccount> = {
    next: (value: UserAccount) => console.log('Received value: ', value),
    error: (err) => console.error('Finished with error: ', err),
    complete: () => console.log('Completed with success'),
  };

  protected readonly currentUser$: Observable<UserAccount> = this.dataService.getUserAccount('1');
  protected collectionOfUserAccounts$?: Observable<Array<UserAccount>>;

  protected createUserAccount(): void {
    const dataForAccountCreation: AccountCreationData = {
      name: 'John',
      email: 'john@atlantis-exp.pg',
      avatar: 'https://www.gateworld.net/wiki/F-302',
      password: 'standard3change',
    };

    this.dataService
      .postUserAccount(dataForAccountCreation)
      .subscribe(this.operationObserver);
  }

  protected patchUserAccount(): void {
    const dataForAccountUpdate: Partial<UserAccount> = {
      email: 'john@atlantis-exp.gp',
    };

    this.dataService
      .patchUserAccount('1', dataForAccountUpdate)
      .subscribe(this.operationObserver);
  }

  protected deleteUserAccount(): void {
    this.dataService.deleteUserAccount('1').subscribe({ next: (value: boolean) => console.log(value) });
  }

  protected readEntireCollection(): void {
    this.collectionOfUserAccounts$ = this.dataService.getUsers();
  }
}