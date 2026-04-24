const numeros = [10, 5, 6, 8, 9]
const media = numeros.reduce((acc, numeros) => acc + numeros, 0) / numeros.length;
console.log(media);
