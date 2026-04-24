const string1 = "amor"; 
const string2 = "roma";
function saoAnagramas(str1, str2) {
    const formatar = str => str.toLowerCase().split('').sort().join('');
    return formatar(str1) === formatar(str2);
}
console.log(saoAnagramas(string1, string2));
  