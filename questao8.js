const lista = "avaliacao";
const frequencia = {};
for (const num of lista) {
    if (frequencia[num]) {
        frequencia[num]++;
    } else {
        frequencia[num] = 1;
    }
}
console.log(frequencia);
