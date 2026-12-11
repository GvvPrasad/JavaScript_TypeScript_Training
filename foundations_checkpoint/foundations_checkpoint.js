// Write isPalindrome(text) that ignores case, spaces and punctuation.
function isPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === [...cleaned].reverse().join("");
}
console.log(isPalindrome('A man, a plan, a canal: Panama'), isPalindrome('hello'));


// Write countVowels(text).
function countVowels(text) {
  let count = 0;
  for (const ch of text.toLowerCase())
    { 
        if ('aeiou'.includes(ch)) count++;
    }
  return count;
}
console.log(countVowels('prasad')); 


// Write titleCase(sentence) that capitalises the first letter of every word
function titleCase(sentence) {
  return sentence
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(titleCase("hello world from javascript")); 


// Write largest(numbers) using a loop and no Math.max. Return undefined for an empty array.
function largest(numbers) {
  if (numbers.length === 0) {
    return undefined;
  }

  let max = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }

  return max;
}


// Write wordFrequency(text) that returns an object of lowercase word counts.
function wordFrequency(text) {
  const matches = text.toLowerCase().match(/\b[\w']+\b/g) || [];
  const counts = {};

  for (const word of matches) {
    counts[word] = (counts[word] || 0) + 1;
  }

  return counts;
}
console.log(wordFrequency('The cat and the hat and the bat'));


// Write isLeapYear(year) and use it to list the leap years from 1896 to 1912.
function isLeapYear(year) {
    return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
}

for (let year = 1896; year <= 1912; year++) {
    if (isLeapYear(year)) {
        console.log(year);
    }
}