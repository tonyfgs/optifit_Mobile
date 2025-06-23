import { AccountDTO } from "../dtos/dto.identity";

export interface IIdentityService {
  register(account: AccountDTO): Promise<AccountDTO>;
  login(account: AccountDTO): Promise<AccountDTO>;
}
