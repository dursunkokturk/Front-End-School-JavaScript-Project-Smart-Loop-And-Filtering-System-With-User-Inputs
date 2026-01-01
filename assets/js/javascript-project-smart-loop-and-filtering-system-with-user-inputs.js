/*

Kullanıcı Girdileriyle Akıllı Döngü ve Filtreleme Sistemi (Bölüm sonu canavarı)

Aşağıdaki kurallara göre bir program yazınız:

    Boş bir sayı dizisi oluşturunuz.

Kullanıcıdan:

    Kaç adet sayı gireceğini alınız.

Kullanıcı sayı girişi yaparken:

    Girilen sayı 0 ise → o turu atlayın
    Girilen sayı negatifse → döngüyü tamamen sonlandırın
    Diğer durumlarda sayıyı diziye ekleyin.

Döngü bittikten sonra:
Dizideki sayıların:

    Toplamını
    Kaç tanesinin tek, kaç tanesinin çift olduğunu yazdırın.

Sonuçları console'a yazdırınız.

*/

let numbers = [];

let numberOfEntries = Number(prompt("Kaç Adet Sayı Gireceksiniz?"));

for (let i = 0; i < numberOfEntries; i++) {
  let userNumber = Number(prompt((i + 1) + ". Sayıyı Giriniz"));
  if (userNumber === 0) {
    continue;
  } else if (userNumber < 0) {
    break;
  } else {
    numbers.push(userNumber);
  }
}

let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}
console.log(`Girilen Sayıların Toplamı: ${total}`);

let singleNumbers = 0;
let doubleNumbers = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    doubleNumbers++;
  } else {
    singleNumbers++;
  }
}
console.log(`Girilen Sayılardan Arasındaki Çift Sayıların Toplam Sayısı: ${doubleNumbers}`);
console.log(`Girilen Sayılardan Arasındaki Tek Sayıların Toplam Sayısı: ${singleNumbers}`);