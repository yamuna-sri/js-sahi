export const isEven = (n) => n%2 === 0;
export const square = (n) => n * n;
export const double = (n) => n * 2;
export const isPrime = (n) => {
    if (n < 2){
        return false;
    }
    for (let d = 2; d <= Math.sqrt(n); d++){  
        if (n % d === 0){
            return false;
        }
    }
    return true;
}