const lista = [1, 2, 2, 3, 3, 3, 4];
const frequencia = {};
for (const num of lista) {
    if (frequencia[num]) {
        frequencia[num]++;
    } else {
        frequencia[num] = 1;
    }
}
console.log(frequencia);
