"use strict";

main();

/*
 * Complete the 'migratoryBirds' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function migratoryBirds(arr) {
  // Write your code here
  if (!arr || arr.length === 0) {
    return 0;
  }

  const count = {}; // hash table, constant look up and write
  let currMax = arr[0];

  for (const num of arr) { // single loop O(n)
    count[num] = (count[num] || 0) + 1;

    if (count[num] > count[currMax]) {
      currMax = num;
    } else if (count[num] === count[currMax] && num < currMax) {
      currMax = num;
    }
  }

  return currMax; 
}

function main() {
  const arr1 = [1, 4, 4, 4, 5, 3];
  const arr2 = [1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4];
  const arr3 = [
    3, 1, 1, 2, 4, 1, 1, 2, 1, 4, 1, 2, 4, 2, 2, 2, 5, 1, 3, 1, 2, 2, 1, 1, 2,
    4, 2, 2, 2, 2, 1, 1, 2, 5, 2, 1, 1, 1, 2, 1, 2, 1, 3, 1, 1, 2, 1, 5, 1, 4,
    1, 1, 1, 3, 5, 2, 1, 1, 4, 2, 4, 2,
  ];
  console.log(migratoryBirds(arr1));
  console.log(migratoryBirds(arr2));
  console.log(migratoryBirds(arr3));
}
