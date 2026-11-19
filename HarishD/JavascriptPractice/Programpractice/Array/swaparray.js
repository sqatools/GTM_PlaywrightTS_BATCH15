var arr = [21, 11, 15, 1, 6, 22, 12];

for (var i = 0; i < arr.length - 1; i++) {

    for (var j = i + 1; j < arr.length; j++) {

        if (arr[i] > arr[j]) {

            var temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;

        }
    }
}

console.log("Sorted array:", arr);