/**
 * Problem: Two Sum
 * Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target.
 * Example: nums = [2,7,11,15], target=9 => [0,1]
 */

// Solution (TypeScript)
export function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement)!, i];
    map.set(nums[i], i);
  }
  return [];
}

// example run
console.log('Output:', twoSum([2,7,11,15], 9));