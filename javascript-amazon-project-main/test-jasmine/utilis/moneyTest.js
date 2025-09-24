import { formatCurrency } from "../../scripts/utilis/money.js";
describe('test suite:formatCurrency',()=>{
it('converts cents in to dollars',()=>{
    expect(formatCurrency(2095)).toEqual('20.95');
});
it('woks with 0 ',()=>{
    expect(formatCurrency(0)).toEqual('0.00');
});
it('rounds up to the nearest cent',()=>{
    expect(formatCurrency(2000.5)).toEqual('20.01')
});
});