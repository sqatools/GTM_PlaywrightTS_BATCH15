var arr = [4, 50, 20, 100, 60, 110, 80, 120]
var max = arr[0]

for (var val1 in arr)
    console.log(val1, arr[val1]) // 0 4 | 1 50 | 2 20 | 3 100 | 4 60 | 5 110 | 6 80 | 7 120
{
    if (arr[val1] > max) {

        max = arr[val1]
    }
}
console.log("Max value in arr :", max)

var arr1 = [4, 50, 20, 100, 60, 110, 80, 120]
var max1 = arr1[0]
for (var value of arr1) {
    if (value > max1) {
        max1 = value
    }
}
console.log("Max value in arr1 :", max1)

console.log('################## MIN VALUE of condition #################')

var arr2 = [4, 50, 20, 100, 60, 110, 80, 120]
var min = arr2[0]
for (var value1 of arr2) {
    if (value1 < min) {
        min = value1
    }
}
console.log("min value of aa2 :", min)

console.log('################## MIN VALUE using in condition #################')

var arr3 = [4, 50, 20, 100, 60, 110, 80, 120]
var min1 = arr3[0]
for (var value2 in arr3) {
    if (arr3[value2] < min1) {
        min1 = arr3(value2)
    }
}
console.log("min value of aa2 :", min1)



