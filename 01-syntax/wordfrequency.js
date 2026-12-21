const countwords = text => {
    const counts ={};
    const words = text.toLowerCase().split(" ");
    for (const word of words) {
        if (counts[word] === undefined) {
            counts[word] = 1;
        } else {
            counts[word] = counts[word] + 1;
        }
    }
    return counts;
};
const sentence = 'the cat and the dog are frnds and are relatives';
const result = countwords(sentence);
console.log(result);
for (const word in result) {
    console.log(word + ': ' + result[word]);
}