var str = "HARISHDESHPADE";
var count = {};

for (var ch of str) {
    console.log("str are converted to char:", ch);

    if (count[ch])
    // count [H] =undifies so it will go to else|count[A] isalso same|count[r]=undefined|count[i]=undefined|
    //count[s]=undefined|count[H]=1| so it will go to loop
    {
        count[ch]++;    // count[H]=2
    }
    else {
        count[ch] = 1;       // count[H]=1|count[A]=1|count[r]=1|count[i]=1|count[s]=1|
    }
}
console.log(count);
console.log('######################################');

var str1 = "Deshpande";
var count1 = {};

for (var i = 0; i < str1.length; i++) {
    var character = str1[i];

    if (count1[character] == undefined) {   //    if (count[character] == undefined) {
        count1[character] = 1;
    } else {
        count1[character] = count1[character] + 1;
        // count1[character] + =1

    }
}
console.log(count1);

console.log('######################################');


var str2 = "aabbbccccddddd";
var count2 = {};
var result = 0;

for (var i = 0; i < str2.length; i++) {

    var character = str2[i];

    if (count2[character] == undefined)     // if the character is not present in the count2 object, it will be undefined, so we initialize it to 1
    {
        count2[character] = 1;
    }
    else {
        count2[character] += 1;
    }
}
console.log(count2);
for (var character in count2) {
    result = result + count2[character];
}
console.log(result); // 14



var str = "Harish Deshpande Vijay";

var word = str.split(" ")
console.log(word)

var result = ""

for (var i = 0; i < word.length; i++) {
    if (i < 2) {
        result = result + word[i][0] + " "
    }
    else {
        result = result + word[i]
    }
}
console.log(result)

