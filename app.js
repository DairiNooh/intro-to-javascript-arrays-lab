// Exercise 1: Define an empty array
const foods = [];
console.log('Exercise 1 result:', foods);

// Exercise 2: Add strings to the array
foods.push('pizza');
foods.push('cheeseburger');
console.log('Exercise 2 result:', foods);

// Exercise 3: Insert at the beginning
foods.unshift('taco');
console.log('Exercise 3 result:', foods);

// Exercise 4: Access an array element
let favFoodIndex = foods.indexOf('pizza');
let favFood = foods[favFoodIndex];
console.log('Exercise 4 result:', favFood);

// Exercise 5: Insert an element beetween two others
foods.splice(2,0,'tofu');
console.log('Exercise 5 result:', foods);

// Exercise 6: Replace elements
foods.splice(1,1,'sushi','cupcake');
console.log('Exercise 6 result:', foods);

// Exercise 7: Using the slice() method
const yummy = foods.slice(1,3);
console.log('Exercise 7 result:', yummy);

// Exercise 8: Finding an index
let soyIdx = foods.indexOf('tofu');
console.log('Exercise 8 result:', soyIdx);

// Exercise 9: Joining elements
let allFoods = foods.join(' -> ');
console.log('Exercise 9 result:', allFoods);

// Exercise 10: Check for an element
let hasSoup = foods.includes('soup');
console.log('Exercise 10 result:', hasSoup);

// Exercise 11: Odd numbers from an array
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = [];
for(let i = 0; i < nums.length; i++)
{
    if(nums[i] % 2 != 0)
    {
        odds.push(nums[i]);
    }
}
console.log('Exercise 11 result:', odds);

// Exercise 12: fizzBuzz with arrays
const fizz = [];
const buzz = [];
const fizzbuzz = [];

for(let j=0; j < nums.length; j++)
{
    if(nums[j] % 3 == 0 && nums[j] % 5 == 0)
    {
        fizzbuzz.push(nums[j]);
        fizz.push(nums[j]);
        buzz.push(nums[j]);
    }
    else if(nums[j] % 3 == 0)
    {
        fizz.push(nums[j]);
    }
    else if(nums[j] % 5 == 0)
    {
        buzz.push(nums[j]);
    }   
}

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

// Exercise 13: Retrieve the last array
const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];

const numList = numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);

// Exercise 14: Accessing within nested arrays

let num = numArrays[2][1];

// Exercise 15: Nested array sum
let total = 0;

for(let a = 0; a < numArrays.length; a++)
{
    for(let b=0; b<numArrays[a].length; b++)
    {
        total += numArrays[a][b];
    }
}
console.log('Exercise 15 result:\n', total);
