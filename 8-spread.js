// Arrays
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const combined = [...nums1, ...nums2];
console.log(combined);

// Objects
const student = { name: "David", matric: "24/030" };
const details = { dept: "COS", level: 100 };
const merged = { ...student, ...details };
console.log(merged);