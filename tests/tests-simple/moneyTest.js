import {formatCurrency} from '../../scripts/utils/money.js';

console.log('Test suit for formatCurrency');

console.log('normal test case');

if(formatCurrency(2095)==='20.95'){
  console.log('passed');
}
else{
  console.log('failed');
}

console.log('test case for 0');

if(formatCurrency(0)==='0.00'){
  console.log('passed');
}
else{
  console.log('failed');
}

console.log('test case for checking round');

if(formatCurrency(2000.5)==='20.01'){
  console.log('passed');
}
else{
  console.log('failed');
}