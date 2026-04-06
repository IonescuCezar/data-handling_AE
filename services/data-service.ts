import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserAccount } from '../interfaces/user-account';
import { AccountCreationData } from '../interfaces/account-creation-data';

@Injectable({ providedIn: 'root' })
export class DataService {
  private httpClient = inject(HttpClient);
  private baseApiUrl: string = '<base_api_url>';

  // (Create) POST one item
  public postUserAccount(data: AccountCreationData): Observable<UserAccount> {
    return this.httpClient.post<UserAccount>(`${this.baseApiUrl}/users`, data);
  }

  // (Read) GET one item (by id)
  public getUserAccount(accountId: string): Observable<UserAccount> {
    return this.httpClient.get<UserAccount>(`${this.baseApiUrl}/users/${accountId}`);
  }

  // (partial Update) PATCH one item
  public patchUserAccount(accountId: string, data: Partial<UserAccount>): Observable<UserAccount> {
    return this.httpClient.patch<UserAccount>(`${this.baseApiUrl}/users/${accountId}`, data);
  }

  // (full Update / replace) PUT one item
  public replaceUserAccount(accountId: string, data: UserAccount): Observable<UserAccount> {
    return this.httpClient.put<UserAccount>(`${this.baseApiUrl}/users/${accountId}`, data);
  }

  // (Delete) DELETE one item
  public deleteUserAccount(accountId: string): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${this.baseApiUrl}/users/${accountId}`);
  }

  // (Read) GET entire collection
  public getUsers(): Observable<Array<UserAccount>> {
    return this.httpClient.get<Array<UserAccount>>(`${this.baseApiUrl}/users`);
  }
}
