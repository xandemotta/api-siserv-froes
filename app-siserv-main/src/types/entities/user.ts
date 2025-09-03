import { ICompany } from './company';
import { IVehicles } from './vehicles';

export interface IUser {
  id: string;
  name: string;
  username: string;
  userType: string;
  tms: boolean;
  wms: boolean;
  erp: boolean;
  mdo: boolean;
  depot: boolean;
  bi: boolean;
  gate: boolean;
  driver: boolean;
  company: ICompany;
  vehicles: IVehicles[];
}
