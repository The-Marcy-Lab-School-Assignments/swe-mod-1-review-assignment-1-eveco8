/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

< When the function is called it didn't check first if the target was in the array 
so it removed the last element of the array regardless of whether it was the target element. To fix this bug 
you need a guard clause to check the target you want to remove is actually in the array. >

*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if(arr.includes(target)) {
  arr.splice(index, 1);
  } 
  return arr;
}


const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
