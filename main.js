// 28.03.2026

// const scores = [45, 67, 82, 90, 55, 100, 73, 88];
// function getTopStudents(arr) {
//   if (!Array.isArray(arr)) return "bu array emas";
//   if (!arr.length) return "array bosh ekan";

//   let filtered = arr
//     .filter((score) => score >= 70)
//     .sort((a, b) => b - a)
//     .map((score) => "Score: " + score)
//     .slice(0, 4);

//   return filtered;
// }

// let res = getTopStudents(scores);

// console.log(res);

// ===============

// const scores = [45, 67, 82, 90, 55, 100, 73, 88];
// function toFilter(arr) {
//   let filteredArr = arr.filter((num) => tubSon(num));
//   return filteredArr;
// }
// function tubSon(num) {
//   let marta = 0;
//   for (let i = 1; i <= num; i++) {
//     if (num % i == 0) {
//       marta++;
//     }
//   }
//   if (marta == 2) {
//     return num;
//   }
// }

// let res = toFilter(scores);
// console.log(res);
// =============================

// const numbers = [4, 15, 6, 23, 8, 42, 16, 3, 9];

// function change(arr) {
//   let filtered = arr
//     .filter((num) => num % 2 == 0)
//     .map((num) => num * 2)
//     .filter((num) => num >= 20)
//     .sort((a, b) => a - b);
//   return filtered;
// }
// let res = change(numbers);
// console.log(res);
// ===========================

// const users = ["john123", "alex", "mike007", "sam", "bob99", "adam"];
// let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// function usersToArr(arr) {
//   let newArr = arr
//     .filter((name) => {
//       for (let j of name) {
//         if (numbers.includes(j)) {
//           return name;
//         }
//       }
//     })
//     .map((name) => {
//       for (let i of name) {
//         if (numbers.includes(i)) {
//           return i;
//         }
//       }
//     })
//     .join(", ");
//   return newArr;
// }

// let res = usersToArr(users);
// console.log(res);

//                 UYGA VAZIFA

// 1
function getLongWords(arr) {
  return arr
    .filter((word) => word.length > 4)
    .map((word) => word.toUpperCase());
}

// 2
function removeNumbers(arr) {
  return arr.filter((word) => {
    if (!typeof word === String) {
      return word;
    }
  });
}

// 3
function getLastThree(arr) {
  return arr.slice(-3);
}

// 4
function sortDescending(arr) {
  return arr.sort((a, b) => b - a);
}

// 5
function addExclamation(arr) {
  return arr.map((word) => word + "!");
}

// 6
function findFirstShort(arr) {
  return arr.find((word) => word.length < 3);
}

// 7
function checkIncludes(arr) {
  return arr.includes("banana");
}

// 8
function getIndexes(str) {
  return {
    first: str.indexOf("b"),
    last: str.lastIndexOf("b"),
  };
}

// 9
function addAndRemove(arr) {
  arr.unshift(0);
  arr.pop();
  return arr;
}

// 10)
function cleanAndJoin(arr) {
  return arr.map((word) => word.trim()).join(", ");
}
