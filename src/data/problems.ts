export type Problem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  starterCode: string;
};

export const problems: Problem[] = [
  {
    id: "two-sum",
    title: "1. Two Sum",
    difficulty: "Easy",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    starterCode: `function twoSum(nums, target) {
  // Write your specific solution here
  
}`,
  },
  {
    id: "reverse-string",
    title: "344. Reverse String",
    difficulty: "Easy",
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with O(1) extra memory.`,
    starterCode: `function reverseString(s) {
  // Your code here
  
}`,
  },
  {
    id: "lru-cache",
    title: "146. LRU Cache",
    difficulty: "Medium",
    description: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.`,
    starterCode: `class LRUCache {
  constructor(capacity) {
    
  }
  
  get(key) {
    
  }
  
  put(key, value) {
    
  }
}`,
  }
];
