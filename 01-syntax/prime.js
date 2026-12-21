function isprime(n){
    if (n < 2){
        return false;
    }
    for (let d = 2; d <= Math.sqrt(n); d++){
        if (n % d == 0){
            return false;
        }   
    }
    return true;
}
console.log(isprime(7))
for (i = 1; i <= 100; i++){
    if (isprime(i)) {
        console.log(i)
    }
}