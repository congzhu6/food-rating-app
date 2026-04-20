import { Additive } from './index';

export type RootStackParamList = {
  Home: undefined;
  Result: undefined;
  AdditiveDetail: { additive: Additive };
  History: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
