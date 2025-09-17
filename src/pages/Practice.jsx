

// import React, { useState } from "react";
// import { Search } from "lucide-react";


// const initialQuestions = [
//   // --- Arrays ---
//   { id: 1, title: "Largest Element in an Array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/largest-element-in-array4009/1" },
//   { id: 2, title: "Second Largest Element in an Array without sorting", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/second-largest3735/1" },
//   { id: 3, title: "Check if the array is sorted", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/" },
//   { id: 4, title: "Remove duplicates from Sorted array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
//   { id: 5, title: "Left Rotate an array by one place", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/rotate-array/description/" },
//   { id: 6, title: "Move Zeros to end", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/move-zeroes/" },
//   { id: 7, title: "Linear Search", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/search-an-element-in-an-array-1587115621/1" },
//   { id: 8, title: "Find missing number in an array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/missing-number/" },
//   { id: 9, title: "Maximum Consecutive Ones", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/max-consecutive-ones/" },
//   { id: 10, title: "Leaders in an Array problem", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1" },
//   { id: 11, title: "Longest Consecutive Sequence in an Array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/longest-consecutive-sequence/" },
//   { id: 12, title: "Kadane's Algorithm, maximum subarray sum", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-subarray/" },
//   { id: 13, title: "Majority Element (>n/2 times)", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/majority-element/" },
//   { id: 14, title: "Stock Buy and Sell", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
//   { id: 15, title: "Maximum Product Subarray", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-product-subarray/" },
//   { id: 16, title: "Left rotate an array by D places", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-array/description/" },
//   { id: 17, title: "Find the Union", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/union-and-intersection-of-two-sorted-arrays-2/" },
//   { id: 18, title: "Find the number that appears once, and others twice", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/single-number/" },
//   { id: 19, title: "Longest subarray with given sum K (positives)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1" },
//   { id: 20, title: "Longest subarray with sum K (Positives + Negatives)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/longest-subarray-with-sum-k-2/" },
//   { id: 21, title: "Set Matrix Zeros", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/set-matrix-zeroes/" },
//   { id: 22, title: "Rotate Matrix by 90 degrees", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-image/" },
//   { id: 23, title: "Rearrange array in alternating positive and negative items", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rearrange-array-elements-by-sign/" },
//   { id: 24, title: "Pascal's Triangle", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/pascals-triangle/" },
//   { id: 25, title: "Majority Element (n/3 times)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/majority-element-ii/" },
//   { id: 26, title: "Largest Subarray with 0 Sum", category: "Arrays", difficulty: "Medium", solved: false, link:"https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1" },
//   { id: 27, title: "Merge Overlapping Subintervals", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/merge-intervals/" },
//   { id: 28, title: "Merge two sorted arrays without extra space", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/merge-sorted-array/" },
//   { id: 29, title: "Print the matrix in spiral manner", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/spiral-matrix/" },
//   { id: 30, title: "4-Sum Problem", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/4sum/" },
//   { id: 31, title: "Count number of subarrays with given xor K", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1" },
//   { id: 32, title: "Find the repeating and missing number", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1" },
//   { id: 33, title: "Count Inversions", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1" },
//   { id: 34, title: "Reverse Pairs", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/reverse-pairs/" },
//   { id: 35, title: "Next Permutation", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/next-permutation/" },
//   { id: 36, title: "Count subarrays with given sum", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/subarray-sum-equals-k/description/" },
  
//   // --- Binary Search ---
//   { id: 37, title: "Binary Search to find X in sorted array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/binary-search/" },
//   { id: 38, title: "Implement Lower Bound", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/implement-lower_bound-and-upper_bound-using-binary-search/" },
//   { id: 39, title: "Implement Upper Bound", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/implement-lower_bound-and-upper_bound-using-binary-search/" },
//   { id: 40, title: "Search Insert Position", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/search-insert-position/" },
//   { id: 41, title: "Find the first or last occurrence of a given number in a sorted array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
//   { id: 42, title: "Count occurrences of a number in a sorted array with duplicates", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/count-occurrences-of-a-number-in-a-sorted-array/" },
//   { id: 43, title: "Find out how many times has an array been rotated", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-rotation-count-rotated-sorted-array/" },
//   { id: 44, title: "Single element in a sorted Array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/single-element-in-a-sorted-array/" },
//   { id: 45, title: "Find the smallest Divisor", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/" },
//   { id: 46, title: "Kth Missing Positive Number", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-missing-positive-number/" },
//   { id: 47, title: "Floor/Ceil in Sorted Array", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/floor-and-ceil-in-a-sorted-array/" },
//   { id: 48, title: "Search in Rotated Sorted Array I", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
//   { id: 49, title: "Search in Rotated Sorted Array II", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/" },
//   { id: 50, title: "Find minimum in Rotated Sorted Array", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
//   { id: 51, title: "Find square root of a number in log n", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sqrtx/" },
//   { id: 52, title: "Find the Nth root of a number using binary search", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/find-nth-root-of-a-number/" },
//   { id: 53, title: "Kth element of 2 sorted arrays", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/kth-element-of-two-sorted-arrays/" },
//   { id: 54, title: "Find peak element", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-peak-element/" },
//   { id: 55, title: "Koko Eating Bananas", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/koko-eating-bananas/" },
//   { id: 56, title: "Minimum days to make M bouquets", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/" },
//   { id: 57, title: "Capacity to Ship Packages within D Days", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" },
//   { id: 58, title: "Aggressive Cows", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/aggressive-cows-problem/" },
//   { id: 59, title: "Book Allocation Problem", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/allocate-minimum-number-of-pages/" },
//   { id: 60, title: "Split array - Largest Sum", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/split-array-largest-sum/" },
//   { id: 61, title: "Painter's partition", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/painters-partition-problem/" },
//   { id: 62, title: "Minimize Max Distance to Gas Station", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/minimize-max-distance-to-gas-station/" },
//   { id: 63, title: "Median of 2 sorted arrays", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
//   { id: 64, title: "Find the row with maximum number of 1's", category: "Binary Search on 2D Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-the-row-with-maximum-number-of-ones/" },
//   { id: 65, title: "Search in a 2D matrix", category: "Binary Search on 2D Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-a-2d-matrix/" },
//   { id: 66, title: "Search in a row and column wise sorted matrix", category: "Binary Search on 2D Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-a-2d-matrix-ii/" },
//   { id: 67, title: "Find Peak Element (2D Matrix)", category: "Binary Search on 2D Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-a-peak-element-in-a-2d-matrix/" },
//   { id: 68, title: "Matrix Median", category: "Binary Search on 2D Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/matrix-median/" },
  
//   // --- Strings ---
//   { id: 69, title: "Sort Characters by frequency", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/sort-characters-by-frequency/" },
//   { id: 70, title: "Maximum Nesting Depth of Parenthesis", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/" },
//   { id: 71, title: "Roman Number to Integer", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/roman-to-integer/" },
//   { id: 72, title: "Integer to Roman", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/integer-to-roman/" },
//   { id: 73, title: "Reverse Every Word in A String", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/reverse-words-in-a-string/" },
//   { id: 74, title: "Remove outermost Paranthesis", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/remove-outermost-parentheses/" },
//   { id: 75, title: "Valid Palindrome", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/valid-palindrome/" },
//   { id: 76, title: "Largest odd number in a string", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/largest-odd-number-in-string/" },
//   { id: 77, title: "Longest Common Prefix", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/longest-common-prefix/" },
//   { id: 78, title: "Isomorphic String", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/isomorphic-strings/" },
//   { id: 79, title: "Z-Function", category: "Strings", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/" },
//   { id: 80, title: "Implement Atoi", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/string-to-integer-atoi/" },
//   { id: 81, title: "Count Number of Substrings", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-substrings-with-distinct-characters/" },
//   { id: 82, title: "Check whether one string is a rotation of another", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-string/" },
//   { id: 83, title: "Check if two strings are anagram of each other", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/valid-anagram/" },
//   { id: 84, title: "Sum of Beauty of all substring", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/" },
//   { id: 85, title: "Minimum number of bracket reversals needed to make an expression balanced", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/minimum-cost-to-make-a-string-valid/" },
//   { id: 86, title: "Count and say", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-and-say/" },
//   { id: 87, title: "Hashing In Strings | Theory", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-duplicate-substring/" },
//   { id: 88, title: "Longest Palindromic Substring", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-palindromic-substring/" },
//   { id: 89, title: "Rabin Karp", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/repeated-string-match/" },
//   { id: 90, title: "KMP algo / LPS(pi) array", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/implement-strstr/" },
//   { id: 91, title: "Shortest Palindrome", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/shortest-palindrome/" },
//   { id: 92, title: "Longest happy prefix", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-happy-prefix/" },
//   { id: 93, title: "Count palindromic subsequence in given string", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/count-palindromic-subsequences/" },

//   // --- Linked Lists ---
//  // --- Easy Linked List Problems ---
//   { id: 1, title: "Find the length of the linkedlist", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-length-of-a-linked-list-iterative-and-recursive/" },
//   { id: 2, title: "Search an element in the LL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/search-an-element-in-a-linked-list-iterative-and-recursive/" },
//   { id: 3, title: "Middle of a LinkedList", category: "Linked List", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
//   { id: 4, title: "Reverse a LinkedList (Iterative/Recursive)", category: "Linked List", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/reverse-linked-list/" },
//   { id: 5, title: "Length of Loop in LL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-length-of-loop-in-linked-list-using-floyds-cycle/" },
//   { id: 6, title: "Inserting a node in LinkedList", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/" },
//   { id: 7, title: "Insert a node in DLL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/doubly-linked-list/" },

//   // --- Medium Linked List Problems ---
//   { id: 8, title: "Deleting a node in LinkedList", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/delete-a-given-node-in-a-linked-list-under-given-constraints/" },
//   { id: 9, title: "Delete a node in DLL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/delete-a-node-in-a-doubly-linked-list/" },
//   { id: 10, title: "Reverse a DLL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/reverse-a-doubly-linked-list/" },
//   { id: 11, title: "Detect a loop in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/linked-list-cycle/" },
//   { id: 12, title: "Find the starting point in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
//   { id: 13, title: "Check if LL is palindrome or not", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/palindrome-linked-list/" },
//   { id: 14, title: "Segregate odd and even nodes in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/segregate-even-and-odd-nodes-in-a-linked-list/" },
//   { id: 15, title: "Remove Nth node from the back of the LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
//   { id: 16, title: "Delete the middle node of LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/" },
//   { id: 17, title: "Sort LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sort-list/" },
//   { id: 18, title: "Sort a LL of 0's 1's and 2's", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-and-2s/" },
//   { id: 19, title: "Find the intersection point of Y LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/intersection-of-two-linked-lists/" },
//   { id: 20, title: "Add 1 to a number represented by LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/plus-one-linked-list/" },
//   { id: 21, title: "Rotate a LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-list/" },

//   // --- Hard Linked List Problems ---
//   { id: 22, title: "Reverse LL in group of given size K", category: "Linked List", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
//   { id: 23, title: "Flattening of LL", category: "Linked List", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/flattening-a-linked-list/" },

//   // --- Recursion ---
// // --- Easy Recursion Problems ---
//   { id: 1, title: "Count Good numbers", category: "Recursion", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/count-good-numbers/" },
//   { id: 2, title: "Reverse a stack using recursion", category: "Recursion", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/reverse-a-stack-using-recursion/" },

//   // --- Medium Recursion Problems ---
//   { id: 3, title: "Pow(x, n)", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/powx-n/" },
//   { id: 4, title: "Sort a stack using recursion", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/sort-a-stack-using-recursion/" },
//   { id: 5, title: "Generate all binary strings", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/recursive-program-to-generate-all-binary-strings-of-length-n/" },
//   { id: 6, title: "Generate Paranthesis", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/generate-parentheses/" },
//   { id: 7, title: "Print all subsequences/Power Set", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/print-all-subsequences-of-a-string/" },
//   { id: 8, title: "Check if there exists a subsequence with sum K", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/print-subsequences-with-given-sum-in-an-array/" },
//   { id: 9, title: "Combination Sum", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/combination-sum/" },
//   { id: 10, title: "Combination Sum-II", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/combination-sum-ii/" },
//   { id: 11, title: "Subset Sum-I", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/subset-sum-problem-dp-25/" },
//   { id: 12, title: "Subset Sum-II", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/subsets-ii/" },
//   { id: 13, title: "Letter Combinations of a Phone number", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
//   { id: 14, title: "Palindrome Partitioning", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/palindrome-partitioning/" },
//   { id: 15, title: "Word Search", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/word-search/" },

//   // --- Hard Recursion Problems ---
//   { id: 16, title: "Recursive Implementation of atoi()", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/string-to-integer-atoi/" },
//   { id: 17, title: "Count all subsequences with sum K", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/count-subsequences-sum-equals-k/" },
//   { id: 18, title: "Combination Sum - III", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/combination-sum-iii/" },
//   { id: 19, title: "N Queen", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/n-queens/" },
//   { id: 20, title: "Rat in a Maze", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/" },
//   { id: 21, title: "Word Break", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-break/" },
//   { id: 22, title: "M Coloring Problem", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/m-coloring-problem-backtracking-5/" },
//   { id: 23, title: "Sudoku Solver", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/sudoku-solver/" },
//   { id: 24, title: "Expression Add Operators", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/expression-add-operators/" },

//   // --- Stack and Queue ---
//  // --- Easy Stack and Queue Problems ---
//   { id: 1, title: "Implement Stack using Arrays", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/stack-data-structure-introduction-and-implementation/" },
//   { id: 2, title: "Implement Queue using Arrays", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/queue-set-1-introduction-and-array-implementation/" },
//   { id: 3, title: "Implement stack using Linkedlist", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/stack-data-structure-introduction-and-implementation/" },
//   { id: 4, title: "Next Greater Element", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/next-greater-element-i/" },
//   { id: 5, title: "Next Smaller Element", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/next-smaller-element/" },
//   { id: 6, title: "Number of NGEs to the right", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/next-greater-element/" },

//   // --- Medium Stack and Queue Problems ---
//   { id: 7, title: "Implement Stack using Queue", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-stack-using-queues/" },
//   { id: 8, title: "Implement Queue using Stack", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
//   { id: 9, title: "Implement queue using Linkedlist", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/queue-linked-list-implementation/" },
//   { id: 10, title: "Check for balanced paranthesis", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/valid-parentheses/" },
//   { id: 11, title: "Implement Min Stack", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/min-stack/" },
//   { id: 12, title: "Next Greater Element 2", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/next-greater-element-ii/" },
//   { id: 13, title: "Sum of subarray minimum", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-subarray-minimums/" },
//   { id: 14, title: "Asteroid Collision", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/asteroid-collision/" },
//   { id: 15, title: "Sum of subarray ranges", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-subarray-ranges/" },
//   { id: 16, title: "Remove k Digits", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/remove-k-digits/" },
//   { id: 17, title: "Stock span problem", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/the-stock-span-problem/" },

//   // --- Hard Stack and Queue Problems ---
//   { id: 18, title: "Trapping Rainwater", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/trapping-rain-water/" },
//   { id: 19, title: "Largest rectangle in a histogram", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
//   { id: 20, title: "Maximal Rectangles", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/maximal-rectangle/" },
//   { id: 21, title: "Sliding Window maximum", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/sliding-window-maximum/" },
//   { id: 22, title: "The Celebrity Problem", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/the-celebrity-problem/" },
//   { id: 23, title: "LRU cache (IMPORTANT)", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/lru-cache/" },
//   { id: 24, title: "LFU cache", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/lfu-cache/" },
  
//   // --- Sliding Window ---
// // --- Easy Sliding Window Problems ---
//   { id: 1, title: "Binary subarray with sum", category: "Sliding Window", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/binary-subarrays-with-sum/" },
  
//   // --- Medium Sliding Window Problems ---
//   { id: 2, title: "Longest Substring Without Repeating Characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
//   { id: 3, title: "Max Consecutive Ones III", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/max-consecutive-ones-iii/" },
//   { id: 4, title: "Fruit Into Baskets", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/fruit-into-baskets/" },
//   { id: 5, title: "Longest repeating character replacement", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
//   { id: 6, title: "Count number of nice subarrays", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-number-of-nice-subarrays/" },
//   { id: 7, title: "Number of substring containing all three characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/" },
//   { id: 8, title: "Maximum points you can obtain from cards", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/" },
//   { id: 9, title: "Longest Substring With At Most K Distinct Characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/" },
//   // --- Heap ---
//   // --- Easy Heap Problems ---
//   { id: 1, title: "Kth largest element in an array", category: "Heap", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
//   { id: 2, title: "Kth smallest element in an array", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/kth-smallestlargest-element-in-unsorted-array/" },
//   { id: 3, title: "Sort K sorted array", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/sort-k-sorted-array/" },
//   { id: 4, title: "Replace each array element by its corresponding rank", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/replace-each-element-array-rank/" },
//   { id: 5, title: "Kth largest element in a stream of running integers", category: "Heap", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },

//   // --- Medium Heap Problems ---
//   { id: 6, title: "Min Heap and Max Heap Implementation", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/binary-heap/" },
//   { id: 7, title: "Check if an array represents a min-heap or not", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/check-if-a-given-array-represents-a-binary-heap/" },
//   { id: 8, title: "Convert min Heap to max Heap", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/convert-min-heap-to-max-heap/" },
//   { id: 9, title: "Task Scheduler", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/task-scheduler/" },
//   { id: 10, title: "Hands of Straights", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/hand-of-straights/" },
//   { id: 11, title: "Design twitter", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/design-twitter/" },
//   { id: 12, title: "Connect 'n' ropes with minimal cost", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/" },
//   { id: 13, title: "Maximum Sum Combination", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/" },
//   { id: 14, title: "K most frequent elements", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/top-k-frequent-elements/" },

//   // --- Hard Heap Problems ---
//   { id: 15, title: "Merge M sorted Lists", category: "Heap", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
//   { id: 16, title: "Find Median from Data Stream", category: "Heap", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-median-from-data-stream/" },

//   // --- Binary Tree ---
//   { id: 116, title: "Invert Binary Tree", category: "Binary Tree", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/invert-binary-tree/" },
//   { id: 117, title: "Binary Tree Level Order Traversal", category: "Binary Tree", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
//   { id: 118, title: "Validate Binary Search Tree", category: "Binary Tree", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/validate-binary-search-tree/" },
//   { id: 119, title: "Binary Tree Maximum Path Sum", category: "Binary Tree", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },

//   // --- Binary Search Tree (BST) ---
//   { id: 120, title: "Lowest Common Ancestor of a BST", category: "BST", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
//   { id: 121, title: "Kth Smallest Element in a BST", category: "BST", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
//   { id: 122, title: "Serialize and Deserialize Binary Tree", category: "BST", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },

//   // --- Graphs ---
//   { id: 123, title: "Number of Islands", category: "Graphs", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-islands/" },
//   { id: 124, title: "Number of Provinces", category: "Graphs", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-provinces/" },
//   { id: 125, title: "Network Delay Time", category: "Graphs", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/network-delay-time/" },
//   { id: 126, title: "Course Schedule", category: "Graphs", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/course-schedule/" },
//   { id: 127, title: "Minimum Spanning Tree (Kruskal)", category: "Graphs", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-5/" },

//   // --- Dynamic Programming (DP) ---
//   { id: 128, title: "Fibonacci Number", category: "DP", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/fibonacci-number/" },
//   { id: 129, title: "Longest Common Subsequence", category: "DP", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-common-subsequence/" },
//   { id: 130, title: "Coin Change", category: "DP", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/coin-change/" },
//   { id: 131, title: "0/1 Knapsack", category: "DP", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/" },
//   { id: 132, title: "Edit Distance", category: "DP", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/edit-distance/" },

//   // --- Bit Manipulation ---
//   { id: 133, title: "Power of Two", category: "Bit Manipulation", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/power-of-two/" },
//   { id: 134, title: "Number of 1 Bits", category: "Bit Manipulation", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-1-bits/" },
//   { id: 135, title: "Single Number", category: "Bit Manipulation", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/single-number/" },
//   { id: 136, title: "Subsets", category: "Bit Manipulation", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/subsets/" },
//   { id: 137, title: "Maximum XOR of Two Numbers", category: "Bit Manipulation", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" },
  
//   // --- Greedy ---
//   { id: 138, title: "Activity Selection", category: "Greedy", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/" },
//   { id: 139, title: "Job Sequencing with Deadlines", category: "Greedy", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/job-sequencing-problem/" },
//   { id: 140, title: "Fractional Knapsack", category: "Greedy", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/fractional-knapsack-problem/" },
//   { id: 141, title: "Huffman Coding", category: "Greedy", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/huffman-coding-greedy-algo-3/" },

//   // --- Trie ---
//   { id: 142, title: "Implement Trie (Prefix Tree)", category: "Trie", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
//   { id: 143, title: "Word Search II", category: "Trie", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-search-ii/" },
//   { id: 144, title: "Word Break", category: "Trie", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-break/" },
// ];

// const allCategories = [
//   "Arrays",
//   "Binary Search",
//   "Binary Search on 2D Arrays",
//   "Strings",
//   "Linked List",
//   "Recursion",
//   "Stack and Queue",
//   "Sliding Window",
//   "Heap",
//   "Binary Tree",
//   "BST",
//   "Graphs",
//   "DP",
//   "Bit Manipulation",
//   "Greedy",
//   "Trie"
// ];

// function Practice({ darkMode }) {
//   const [questionsList, setQuestionsList] = useState(
//     () => initialQuestions.map(q => ({ ...q, solved: false }))
//   );
//   const [expandedCategory, setExpandedCategory] = useState(null);
//   const [selectedDifficulty, setSelectedDifficulty] = useState(null);
//   const [categorySearchTerm, setCategorySearchTerm] = useState("");
//   const [problemSearchTerm, setProblemSearchTerm] = useState("");

//   const handleCheckboxChange = (id) => {
//     setQuestionsList(prevList =>
//       prevList.map(q =>
//         q.id === id ? { ...q, solved: !q.solved } : q
//       )
//     );
//   };

//   const filteredCategories = allCategories.filter(cat =>
//     cat.toLowerCase().includes(categorySearchTerm.toLowerCase())
//   );

//   const filteredQuestions = questionsList.filter((q) => {
//     if (expandedCategory && q.category !== expandedCategory) {
//       return false;
//     }
    
//     if (selectedDifficulty && q.difficulty !== selectedDifficulty) {
//       return false;
//     }
    
//     if (problemSearchTerm && !q.title.toLowerCase().includes(problemSearchTerm.toLowerCase())) {
//       return false;
//     }
    
//     return true;
//   });

//   const totalQuestions = questionsList.length;
//   const solvedQuestions = questionsList.filter(q => q.solved).length;
//   const completionPercentage = totalQuestions > 0 ? Math.round((solvedQuestions / totalQuestions) * 100) : 0;

//   const difficultyStats = {
//     Easy: { total: questionsList.filter(q => q.difficulty === "Easy").length, solved: questionsList.filter(q => q.difficulty === "Easy" && q.solved).length },
//     Medium: { total: questionsList.filter(q => q.difficulty === "Medium").length, solved: questionsList.filter(q => q.difficulty === "Medium" && q.solved).length },
//     Hard: { total: questionsList.filter(q => q.difficulty === "Hard").length, solved: questionsList.filter(q => q.difficulty === "Hard" && q.solved).length },
//   };

//   const difficultyColors = {
//     Easy: '#22C55E', // Green
//     Medium: '#F97316', // Orange
//     Hard: '#EF4444' // Red
//   };

//   const getDifficultyColorClass = (difficulty) => {
//     switch (difficulty) {
//       case "Easy":
//         return darkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-700";
//       case "Medium":
//         return darkMode ? "bg-pink-900 text-pink-300" : "bg-pink-100 text-pink-700";
//       case "Hard":
//         return darkMode ? "bg-red-900 text-red-300" : "bg-red-100 text-red-700";
//       default:
//         return darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-200 text-gray-800";
//     }
//   };

//   const getCategoryColorClass = (category) => {
//     switch (category) {
//       case "Arrays":
//         return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
//       case "Binary Search":
//       case "Binary Search on 2D Arrays":
//         return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
//       case "Strings":
//         return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
//       case "Linked List":
//         return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
//       case "Recursion":
//         return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
//       case "Stack and Queue":
//         return darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100 text-yellow-700";
//       case "Sliding Window":
//         return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
//       case "Heap":
//         return darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100 text-yellow-700"
//       case "Binary Tree":
//         return darkMode ? "bg-rose-900 text-rose-200" : "bg-rose-100 text-rose-700";
//       case "BST":
//         return darkMode ? "bg-violet-900 text-violet-200" : "bg-violet-100 text-violet-700";
//       case "Trie":
//         return darkMode ? "bg-amber-900 text-amber-200" : "bg-amber-100 text-amber-700";
//       case "DP":
//         return darkMode ? "bg-lime-900 text-lime-200" : "bg-lime-100 text-lime-700";
//       case "Greedy":
//         return darkMode ? "bg-emerald-900 text-emerald-200" : "bg-emerald-100 text-emerald-700";
//       case "Graphs":
//         return darkMode ? "bg-indigo-900 text-indigo-200" : "bg-indigo-100 text-indigo-700";
//       case "Bit Manipulation":
//         return darkMode ? "bg-pink-900 text-pink-200" : "bg-pink-100 text-pink-700";
//       default:
//         return darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-700";
//     }
//   };

//   return (
//     <div
//       className={`flex min-h-screen transition-colors duration-500 pt-20 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
//     >
//       {/* Sidebar */}
//       <div className={`w-72 border-r p-4 transition-colors duration-500 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
//         <h1 className="text-lg font-bold mb-4">Filters</h1>
//         <div className="relative mb-6">
//           <Search className={`absolute left-3 top-2.5 w-4 h-4 ${darkMode ? "text-purple-300" : "text-purple-500"}`} />
//           <input
//             type="text"
//             placeholder="Search category..."
//             className={`w-full pl-9 pr-3 py-2 rounded-md text-sm outline-none transition-colors duration-300 ${darkMode ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-400" : "bg-purple-50 border border-purple-200 text-black focus:ring-2 focus:ring-purple-500"}`}
//             value={categorySearchTerm}
//             onChange={(e) => setCategorySearchTerm(e.target.value)}
//           />
//         </div>
//         <h2 className="font-semibold text-base mb-3">Category</h2>
//         <ul className="space-y-3">
//           {filteredCategories.map((cat) => (
//             <li key={cat}>
//               <label className="flex items-center space-x-2 cursor-pointer" onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}>
//                 <input type="checkbox" checked={expandedCategory === cat} readOnly className="w-4 h-4 accent-purple-600 border-2 border-purple-400 rounded" />
//                 <span className="font-medium text-purple-500">{cat}</span>
//               </label>
//               {expandedCategory === cat && (
//                 <div className="ml-6 mt-2 space-y-2">
//                   {["Easy", "Medium", "Hard"].map((diff) => (
//                     <label key={diff} className="flex items-center space-x-2 cursor-pointer" onClick={() => setSelectedDifficulty(selectedDifficulty === diff ? null : diff)}>
//                       <input type="checkbox" checked={selectedDifficulty === diff} readOnly className={`w-4 h-4 rounded border-2 ${getDifficultyColorClass(diff).includes('green') ? 'border-green-500 checked:bg-green-500' : getDifficultyColorClass(diff).includes('pink') ? 'border-pink-500 checked:bg-pink-500' : 'border-red-500 checked:bg-red-500'}`} />
//                       <span className={`text-sm font-medium ${darkMode ? (diff === 'Easy' ? 'text-green-300' : diff === 'Medium' ? 'text-pink-400' : 'text-red-300') : (diff === 'Easy' ? 'text-green-700' : diff === 'Medium' ? 'text-pink-700' : 'text-red-700')}`}>{diff}</span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Right Content */}
//       <div className="flex-1 p-6">
//         {/* Progress Section */}
//         <div className={`p-6 rounded-lg mb-6 shadow-md transition-colors duration-500 ${darkMode ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"}`}>
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-bold">Progress</h2>
//           </div>
//           <div className="flex items-center space-x-6">
//             {/* Total Progress */}
//             <div className="flex flex-col items-start min-w-[120px]">
//               <span className="text-2xl font-bold">{solvedQuestions} / {totalQuestions}</span>
//               <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-800"}`}>Total Progress</p>
//             </div>
            
//             {/* Circle and percentage */}
//             <div className="flex flex-col items-center">
//               <div className="w-20 h-20 relative">
//                 <svg className="w-full h-full transform -rotate-90">
//                   <circle className={`stroke-current ${darkMode ? "text-gray-700" : "text-gray-300"}`} strokeWidth="6" fill="transparent" r="30" cx="40" cy="40" />
//                   <circle 
//                     className="stroke-current text-orange-500" 
//                     strokeWidth="6" 
//                     strokeDasharray={30 * 2 * Math.PI} 
//                     strokeDashoffset={30 * 2 * Math.PI - (completionPercentage / 100) * (30 * 2 * Math.PI)} 
//                     strokeLinecap="round" 
//                     fill="transparent" 
//                     r="30" cx="40" cy="40" 
//                   />
//                 </svg>
//                 <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-lg ${darkMode ? "text-white" : "text-gray-900"}`}>{completionPercentage}%</span>
//               </div>
//             </div>

//             {/* Separators and Difficulty Progress */}
//             {Object.keys(difficultyStats).map(diff => (
//               <div key={diff} className="flex-1 flex flex-col items-center px-6 border-l border-gray-700 first:border-l-0">
//                 <span className={`font-semibold ${darkMode ? "text-gray-300" : "text-gray-900"}`}>{diff}</span>
//                 <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-800"}`}>{difficultyStats[diff].solved} / {difficultyStats[diff].total} completed</p>
//                 <div className={`w-28 h-2 mt-1 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`}>
//                   <div 
//                     className={`h-full rounded-full`} 
//                     style={{ 
//                       width: `${(difficultyStats[diff].solved / difficultyStats[diff].total) * 100}%`,
//                       backgroundColor: difficultyColors[diff] 
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <h2 className="text-2xl font-bold mb-4">Practice Problems</h2>
//         <div className="relative mb-4 w-1/2">
//           <Search className={`absolute left-3 top-2.5 w-4 h-4 ${darkMode ? "text-purple-300" : "text-purple-500"}`} />
//           <input
//             type="text"
//             placeholder="Search problems..."
//             className={`w-full pl-9 pr-3 py-2 rounded-md text-sm outline-none transition-colors duration-300 ${darkMode ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-400" : "bg-purple-50 border border-purple-200 text-black focus:ring-2 focus:ring-purple-500"}`}
//             value={problemSearchTerm}
//             onChange={(e) => setProblemSearchTerm(e.target.value)}
//           />
//         </div>
//         {filteredQuestions.length === 0 ? (
//           <p className={`text-gray-500 ${darkMode ? "dark:text-gray-400" : ""}`}>No problems found.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className={`w-full border rounded-lg transition-colors duration-500 ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
//               <thead className={darkMode ? "bg-gray-700" : "bg-gray-100"}>
//                 <tr>
//                   <th className="p-3 text-left">Status</th>
//                   <th className="p-3 text-left">Problem Title</th>
//                   <th className="p-3 text-left">Category</th>
//                   <th className="p-3 text-left">Difficulty</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredQuestions.map((q) => (
//                   <tr key={q.id} className={`border-t ${darkMode ? "border-gray-700 hover:bg-gray-800" : "border-gray-200 hover:bg-gray-50"}`}>
//                     <td className="p-3">
//                       <input
//                         type="checkbox"
//                         checked={q.solved}
//                         onChange={() => handleCheckboxChange(q.id)}
//                         className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
//                       />
//                     </td>
//                     <td className="p-3">
//                       <a href={q.link} target="_blank" rel="noopener noreferrer" className={`font-medium ${darkMode ? "text-gray-200 hover:text-purple-400" : "text-gray-900 hover:text-purple-600"}`}>
//                         {q.title}
//                       </a>
//                     </td>
//                     <td className="p-3">
//                       <span className={`px-2 py-1 text-sm rounded-full ${getCategoryColorClass(q.category)}`}>
//                         {q.category}
//                       </span>
//                     </td>
//                     <td className="p-3">
//                       <span className={`px-2 py-1 text-sm rounded-full ${getDifficultyColorClass(q.difficulty)}`}>
//                         {q.difficulty}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Practice;










import React, { useState } from "react";
import { Search } from "lucide-react";


const initialQuestions = [
  // --- Arrays ---
  { id: 1, title: "Largest Element in an Array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/largest-element-in-array4009/1" },
  { id: 2, title: "Second Largest Element in an Array without sorting", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/second-largest3735/1" },
  { id: 3, title: "Check if the array is sorted", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/" },
  { id: 4, title: "Remove duplicates from Sorted array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
  { id: 5, title: "Left Rotate an array by one place", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/rotate-array/description/" },
  { id: 6, title: "Move Zeros to end", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/move-zeroes/" },
  { id: 7, title: "Linear Search", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/search-an-element-in-an-array-1587115621/1" },
  { id: 8, title: "Find missing number in an array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/missing-number/" },
  { id: 9, title: "Maximum Consecutive Ones", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/max-consecutive-ones/" },
  { id: 10, title: "Leaders in an Array problem", category: "Arrays", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1" },
  { id: 11, title: "Longest Consecutive Sequence in an Array", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/longest-consecutive-sequence/" },
  { id: 12, title: "Kadane's Algorithm, maximum subarray sum", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-subarray/" },
  { id: 13, title: "Majority Element (>n/2 times)", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/majority-element/" },
  { id: 14, title: "Stock Buy and Sell", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { id: 15, title: "Maximum Product Subarray", category: "Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-product-subarray/" },
  { id: 16, title: "Left rotate an array by D places", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-array/description/" },
  { id: 17, title: "Find the Union", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/union-and-intersection-of-two-sorted-arrays-2/" },
  { id: 18, title: "Find the number that appears once, and others twice", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/single-number/" },
  { id: 19, title: "Longest subarray with given sum K (positives)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1" },
  { id: 20, title: "Longest subarray with sum K (Positives + Negatives)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/longest-subarray-with-sum-k-2/" },
  { id: 21, title: "Set Matrix Zeros", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/set-matrix-zeroes/" },
  { id: 22, title: "Rotate Matrix by 90 degrees", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-image/" },
  { id: 23, title: "Rearrange array in alternating positive and negative items", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rearrange-array-elements-by-sign/" },
  { id: 24, title: "Pascal's Triangle", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/pascals-triangle/" },
  { id: 25, title: "Majority Element (n/3 times)", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/majority-element-ii/" },
  { id: 26, title: "Largest Subarray with 0 Sum", category: "Arrays", difficulty: "Medium", solved: false, link:"https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1" },
  { id: 27, title: "Merge Overlapping Subintervals", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/merge-intervals/" },
  { id: 28, title: "Merge two sorted arrays without extra space", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/merge-sorted-array/" },
  { id: 29, title: "Print the matrix in spiral manner", category: "Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/spiral-matrix/" },
  { id: 30, title: "4-Sum Problem", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/4sum/" },
  { id: 31, title: "Count number of subarrays with given xor K", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1" },
  { id: 32, title: "Find the repeating and missing number", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1" },
  { id: 33, title: "Count Inversions", category: "Arrays", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1" },
  { id: 34, title: "Reverse Pairs", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/reverse-pairs/" },
  { id: 35, title: "Next Permutation", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/next-permutation/" },
  { id: 36, title: "Count subarrays with given sum", category: "Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/subarray-sum-equals-k/description/" },
  
  // --- Binary Search ---
  { id: 37, title: "Binary Search to find X in sorted array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/binary-search/" },
  { id: 38, title: "Implement Lower Bound", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/implement-lower_bound-and-upper_bound-using-binary-search/" },
  { id: 39, title: "Implement Upper Bound", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/implement-lower_bound-and-upper_bound-using-binary-search/" },
  { id: 40, title: "Search Insert Position", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/search-insert-position/" },
  { id: 41, title: "Find the first or last occurrence of a given number in a sorted array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
  { id: 42, title: "Count occurrences of a number in a sorted array with duplicates", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/count-occurrences-of-a-number-in-a-sorted-array/" },
  { id: 43, title: "Find out how many times has an array been rotated", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-rotation-count-rotated-sorted-array/" },
  { id: 44, title: "Single element in a sorted Array", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/single-element-in-a-sorted-array/" },
  { id: 45, title: "Find the smallest Divisor", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/" },
  { id: 46, title: "Kth Missing Positive Number", category: "Binary Search", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-missing-positive-number/" },
  { id: 47, title: "Floor/Ceil in Sorted Array", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/floor-and-ceil-in-a-sorted-array/" },
  { id: 48, title: "Search in Rotated Sorted Array I", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
  { id: 49, title: "Search in Rotated Sorted Array II", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/" },
  { id: 50, title: "Find minimum in Rotated Sorted Array", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
  { id: 51, title: "Find square root of a number in log n", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sqrtx/" },
  { id: 52, title: "Find the Nth root of a number using binary search", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/find-nth-root-of-a-number/" },
  { id: 53, title: "Kth element of 2 sorted arrays", category: "Binary Search", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/kth-element-of-two-sorted-arrays/" },
  { id: 54, title: "Find peak element", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-peak-element/" },
  { id: 55, title: "Koko Eating Bananas", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/koko-eating-bananas/" },
  { id: 56, title: "Minimum days to make M bouquets", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/" },
  { id: 57, title: "Capacity to Ship Packages within D Days", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" },
  { id: 58, title: "Aggressive Cows", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/aggressive-cows-problem/" },
  { id: 59, title: "Book Allocation Problem", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/allocate-minimum-number-of-pages/" },
  { id: 60, title: "Split array - Largest Sum", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/split-array-largest-sum/" },
  { id: 61, title: "Painter's partition", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/painters-partition-problem/" },
  { id: 62, title: "Minimize Max Distance to Gas Station", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/minimize-max-distance-to-gas-station/" },
  { id: 63, title: "Median of 2 sorted arrays", category: "Binary Search", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
  { id: 64, title: "Find the row with maximum number of 1's", category: "Binary Search on 2D Arrays", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/find-the-row-with-maximum-number-of-ones/" },
  { id: 65, title: "Search in a 2D matrix", category: "Binary Search on 2D Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-a-2d-matrix/" },
  { id: 66, title: "Search in a row and column wise sorted matrix", category: "Binary Search on 2D Arrays", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/search-a-2d-matrix-ii/" },
  { id: 67, title: "Find Peak Element (2D Matrix)", category: "Binary Search on 2D Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-a-peak-element-in-a-2d-matrix/" },
  { id: 68, title: "Matrix Median", category: "Binary Search on 2D Arrays", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/matrix-median/" },
  
  // --- Strings ---
  { id: 69, title: "Sort Characters by frequency", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/sort-characters-by-frequency/" },
  { id: 70, title: "Maximum Nesting Depth of Parenthesis", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/" },
  { id: 71, title: "Roman Number to Integer", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/roman-to-integer/" },
  { id: 72, title: "Integer to Roman", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/integer-to-roman/" },
  { id: 73, title: "Reverse Every Word in A String", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/reverse-words-in-a-string/" },
  { id: 74, title: "Remove outermost Paranthesis", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/remove-outermost-parentheses/" },
  { id: 75, title: "Valid Palindrome", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/valid-palindrome/" },
  { id: 76, title: "Largest odd number in a string", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/largest-odd-number-in-string/" },
  { id: 77, title: "Longest Common Prefix", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/longest-common-prefix/" },
  { id: 78, title: "Isomorphic String", category: "Strings", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/isomorphic-strings/" },
  { id: 79, title: "Z-Function", category: "Strings", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/" },
  { id: 80, title: "Implement Atoi", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/string-to-integer-atoi/" },
  { id: 81, title: "Count Number of Substrings", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-substrings-with-distinct-characters/" },
  { id: 82, title: "Check whether one string is a rotation of another", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-string/" },
  { id: 83, title: "Check if two strings are anagram of each other", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/valid-anagram/" },
  { id: 84, title: "Sum of Beauty of all substring", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/" },
  { id: 85, title: "Minimum number of bracket reversals needed to make an expression balanced", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/minimum-cost-to-make-a-string-valid/" },
  { id: 86, title: "Count and say", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-and-say/" },
  { id: 87, title: "Hashing In Strings | Theory", category: "Strings", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-duplicate-substring/" },
  { id: 88, title: "Longest Palindromic Substring", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-palindromic-substring/" },
  { id: 89, title: "Rabin Karp", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/repeated-string-match/" },
  { id: 90, title: "KMP algo / LPS(pi) array", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/implement-strstr/" },
  { id: 91, title: "Shortest Palindrome", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/shortest-palindrome/" },
  { id: 92, title: "Longest happy prefix", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-happy-prefix/" },
  { id: 93, title: "Count palindromic subsequence in given string", category: "Strings", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/count-palindromic-subsequences/" },

  // --- Linked Lists ---
 // --- Easy Linked List Problems ---
  { id: 1, title: "Find the length of the linkedlist", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-length-of-a-linked-list-iterative-and-recursive/" },
  { id: 2, title: "Search an element in the LL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/search-an-element-in-a-linked-list-iterative-and-recursive/" },
  { id: 3, title: "Middle of a LinkedList", category: "Linked List", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
  { id: 4, title: "Reverse a LinkedList (Iterative/Recursive)", category: "Linked List", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/reverse-linked-list/" },
  { id: 5, title: "Length of Loop in LL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/find-length-of-loop-in-linked-list-using-floyds-cycle/" },
  { id: 6, title: "Inserting a node in LinkedList", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/" },
  { id: 7, title: "Insert a node in DLL", category: "Linked List", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/doubly-linked-list/" },

  // --- Medium Linked List Problems ---
  { id: 8, title: "Deleting a node in LinkedList", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/delete-a-given-node-in-a-linked-list-under-given-constraints/" },
  { id: 9, title: "Delete a node in DLL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/delete-a-node-in-a-doubly-linked-list/" },
  { id: 10, title: "Reverse a DLL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/reverse-a-doubly-linked-list/" },
  { id: 11, title: "Detect a loop in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/linked-list-cycle/" },
  { id: 12, title: "Find the starting point in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
  { id: 13, title: "Check if LL is palindrome or not", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/palindrome-linked-list/" },
  { id: 14, title: "Segregate odd and even nodes in LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/segregate-even-and-odd-nodes-in-a-linked-list/" },
  { id: 15, title: "Remove Nth node from the back of the LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
  { id: 16, title: "Delete the middle node of LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/" },
  { id: 17, title: "Sort LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sort-list/" },
  { id: 18, title: "Sort a LL of 0's 1's and 2's", category: "Linked List", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-and-2s/" },
  { id: 19, title: "Find the intersection point of Y LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/intersection-of-two-linked-lists/" },
  { id: 20, title: "Add 1 to a number represented by LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/plus-one-linked-list/" },
  { id: 21, title: "Rotate a LL", category: "Linked List", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/rotate-list/" },

  // --- Hard Linked List Problems ---
  { id: 22, title: "Reverse LL in group of given size K", category: "Linked List", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
  { id: 23, title: "Flattening of LL", category: "Linked List", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/flattening-a-linked-list/" },

  // --- Recursion ---
// --- Easy Recursion Problems ---
  { id: 1, title: "Count Good numbers", category: "Recursion", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/count-good-numbers/" },
  { id: 2, title: "Reverse a stack using recursion", category: "Recursion", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/reverse-a-stack-using-recursion/" },

  // --- Medium Recursion Problems ---
  { id: 3, title: "Pow(x, n)", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/powx-n/" },
  { id: 4, title: "Sort a stack using recursion", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/sort-a-stack-using-recursion/" },
  { id: 5, title: "Generate all binary strings", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/recursive-program-to-generate-all-binary-strings-of-length-n/" },
  { id: 6, title: "Generate Paranthesis", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/generate-parentheses/" },
  { id: 7, title: "Print all subsequences/Power Set", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/print-all-subsequences-of-a-string/" },
  { id: 8, title: "Check if there exists a subsequence with sum K", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/print-subsequences-with-given-sum-in-an-array/" },
  { id: 9, title: "Combination Sum", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/combination-sum/" },
  { id: 10, title: "Combination Sum-II", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/combination-sum-ii/" },
  { id: 11, title: "Subset Sum-I", category: "Recursion", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/subset-sum-problem-dp-25/" },
  { id: 12, title: "Subset Sum-II", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/subsets-ii/" },
  { id: 13, title: "Letter Combinations of a Phone number", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
  { id: 14, title: "Palindrome Partitioning", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/palindrome-partitioning/" },
  { id: 15, title: "Word Search", category: "Recursion", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/word-search/" },

  // --- Hard Recursion Problems ---
  { id: 16, title: "Recursive Implementation of atoi()", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/string-to-integer-atoi/" },
  { id: 17, title: "Count all subsequences with sum K", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/count-subsequences-sum-equals-k/" },
  { id: 18, title: "Combination Sum - III", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/combination-sum-iii/" },
  { id: 19, title: "N Queen", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/n-queens/" },
  { id: 20, title: "Rat in a Maze", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/" },
  { id: 21, title: "Word Break", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-break/" },
  { id: 22, title: "M Coloring Problem", category: "Recursion", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/m-coloring-problem-backtracking-5/" },
  { id: 23, title: "Sudoku Solver", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/sudoku-solver/" },
  { id: 24, title: "Expression Add Operators", category: "Recursion", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/expression-add-operators/" },

  // --- Stack and Queue ---
 // --- Easy Stack and Queue Problems ---
  { id: 1, title: "Implement Stack using Arrays", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/stack-data-structure-introduction-and-implementation/" },
  { id: 2, title: "Implement Queue using Arrays", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/queue-set-1-introduction-and-array-implementation/" },
  { id: 3, title: "Implement stack using Linkedlist", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/stack-data-structure-introduction-and-implementation/" },
  { id: 4, title: "Next Greater Element", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/next-greater-element-i/" },
  { id: 5, title: "Next Smaller Element", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/next-smaller-element/" },
  { id: 6, title: "Number of NGEs to the right", category: "Stack and Queue", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/next-greater-element/" },

  // --- Medium Stack and Queue Problems ---
  { id: 7, title: "Implement Stack using Queue", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-stack-using-queues/" },
  { id: 8, title: "Implement Queue using Stack", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
  { id: 9, title: "Implement queue using Linkedlist", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/queue-linked-list-implementation/" },
  { id: 10, title: "Check for balanced paranthesis", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/valid-parentheses/" },
  { id: 11, title: "Implement Min Stack", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/min-stack/" },
  { id: 12, title: "Next Greater Element 2", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/next-greater-element-ii/" },
  { id: 13, title: "Sum of subarray minimum", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-subarray-minimums/" },
  { id: 14, title: "Asteroid Collision", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/asteroid-collision/" },
  { id: 15, title: "Sum of subarray ranges", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/sum-of-subarray-ranges/" },
  { id: 16, title: "Remove k Digits", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/remove-k-digits/" },
  { id: 17, title: "Stock span problem", category: "Stack and Queue", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/the-stock-span-problem/" },

  // --- Hard Stack and Queue Problems ---
  { id: 18, title: "Trapping Rainwater", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/trapping-rain-water/" },
  { id: 19, title: "Largest rectangle in a histogram", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
  { id: 20, title: "Maximal Rectangles", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/maximal-rectangle/" },
  { id: 21, title: "Sliding Window maximum", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/sliding-window-maximum/" },
  { id: 22, title: "The Celebrity Problem", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/the-celebrity-problem/" },
  { id: 23, title: "LRU cache (IMPORTANT)", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/lru-cache/" },
  { id: 24, title: "LFU cache", category: "Stack and Queue", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/lfu-cache/" },
  
  // --- Sliding Window ---
// --- Easy Sliding Window Problems ---
  { id: 1, title: "Binary subarray with sum", category: "Sliding Window", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/binary-subarrays-with-sum/" },
  
  // --- Medium Sliding Window Problems ---
  { id: 2, title: "Longest Substring Without Repeating Characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { id: 3, title: "Max Consecutive Ones III", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/max-consecutive-ones-iii/" },
  { id: 4, title: "Fruit Into Baskets", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/fruit-into-baskets/" },
  { id: 5, title: "Longest repeating character replacement", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
  { id: 6, title: "Count number of nice subarrays", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/count-number-of-nice-subarrays/" },
  { id: 7, title: "Number of substring containing all three characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/" },
  { id: 8, title: "Maximum points you can obtain from cards", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/" },
  { id: 9, title: "Longest Substring With At Most K Distinct Characters", category: "Sliding Window", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/" },
  // --- Heap ---
  // --- Easy Heap Problems ---
  { id: 1, title: "Kth largest element in an array", category: "Heap", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
  { id: 2, title: "Kth smallest element in an array", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/kth-smallestlargest-element-in-unsorted-array/" },
  { id: 3, title: "Sort K sorted array", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/sort-k-sorted-array/" },
  { id: 4, title: "Replace each array element by its corresponding rank", category: "Heap", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/replace-each-element-array-rank/" },
  { id: 5, title: "Kth largest element in a stream of running integers", category: "Heap", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },

  // --- Medium Heap Problems ---
  { id: 6, title: "Min Heap and Max Heap Implementation", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/binary-heap/" },
  { id: 7, title: "Check if an array represents a min-heap or not", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/check-if-a-given-array-represents-a-binary-heap/" },
  { id: 8, title: "Convert min Heap to max Heap", category: "Heap", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/convert-min-heap-to-max-heap/" },
  { id: 9, title: "Task Scheduler", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/task-scheduler/" },
  { id: 10, title: "Hands of Straights", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/hand-of-straights/" },
  { id: 11, title: "Design twitter", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/design-twitter/" },
  { id: 12, title: "Connect 'n' ropes with minimal cost", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/" },
  { id: 13, title: "Maximum Sum Combination", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/" },
  { id: 14, title: "K most frequent elements", category: "Heap", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/top-k-frequent-elements/" },

  // --- Hard Heap Problems ---
  { id: 15, title: "Merge M sorted Lists", category: "Heap", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
  { id: 16, title: "Find Median from Data Stream", category: "Heap", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/find-median-from-data-stream/" },

  // --- Binary Tree ---
  { id: 116, title: "Invert Binary Tree", category: "Binary Tree", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/invert-binary-tree/" },
  { id: 117, title: "Binary Tree Level Order Traversal", category: "Binary Tree", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
  { id: 118, title: "Validate Binary Search Tree", category: "Binary Tree", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/validate-binary-search-tree/" },
  { id: 119, title: "Binary Tree Maximum Path Sum", category: "Binary Tree", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },

  // --- Binary Search Tree (BST) ---
  { id: 120, title: "Lowest Common Ancestor of a BST", category: "BST", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
  { id: 121, title: "Kth Smallest Element in a BST", category: "BST", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
  { id: 122, title: "Serialize and Deserialize Binary Tree", category: "BST", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },

  // --- Graphs ---
  { id: 123, title: "Number of Islands", category: "Graphs", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-islands/" },
  { id: 124, title: "Number of Provinces", category: "Graphs", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-provinces/" },
  { id: 125, title: "Network Delay Time", category: "Graphs", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/network-delay-time/" },
  { id: 126, title: "Course Schedule", category: "Graphs", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/course-schedule/" },
  { id: 127, title: "Minimum Spanning Tree (Kruskal)", category: "Graphs", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-5/" },

  // --- Dynamic Programming (DP) ---
  { id: 128, title: "Fibonacci Number", category: "DP", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/fibonacci-number/" },
  { id: 129, title: "Longest Common Subsequence", category: "DP", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/longest-common-subsequence/" },
  { id: 130, title: "Coin Change", category: "DP", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/coin-change/" },
  { id: 131, title: "0/1 Knapsack", category: "DP", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/" },
  { id: 132, title: "Edit Distance", category: "DP", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/edit-distance/" },

  // --- Bit Manipulation ---
  { id: 133, title: "Power of Two", category: "Bit Manipulation", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/power-of-two/" },
  { id: 134, title: "Number of 1 Bits", category: "Bit Manipulation", difficulty: "Easy", solved: false, link: "https://leetcode.com/problems/number-of-1-bits/" },
  { id: 135, title: "Single Number", category: "Bit Manipulation", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/single-number/" },
  { id: 136, title: "Subsets", category: "Bit Manipulation", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/subsets/" },
  { id: 137, title: "Maximum XOR of Two Numbers", category: "Bit Manipulation", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" },
  
  // --- Greedy ---
  { id: 138, title: "Activity Selection", category: "Greedy", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/" },
  { id: 139, title: "Job Sequencing with Deadlines", category: "Greedy", difficulty: "Medium", solved: false, link: "https://www.geeksforgeeks.org/job-sequencing-problem/" },
  { id: 140, title: "Fractional Knapsack", category: "Greedy", difficulty: "Easy", solved: false, link: "https://www.geeksforgeeks.org/fractional-knapsack-problem/" },
  { id: 141, title: "Huffman Coding", category: "Greedy", difficulty: "Hard", solved: false, link: "https://www.geeksforgeeks.org/huffman-coding-greedy-algo-3/" },

  // --- Trie ---
  { id: 142, title: "Implement Trie (Prefix Tree)", category: "Trie", difficulty: "Medium", solved: false, link: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
  { id: 143, title: "Word Search II", category: "Trie", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-search-ii/" },
  { id: 144, title: "Word Break", category: "Trie", difficulty: "Hard", solved: false, link: "https://leetcode.com/problems/word-break/" },
];

const allCategories = [
  "Arrays",
  "Binary Search",
  "Binary Search on 2D Arrays",
  "Strings",
  "Linked List",
  "Recursion",
  "Stack and Queue",
  "Sliding Window",
  "Heap",
  "Binary Tree",
  "BST",
  "Graphs",
  "DP",
  "Bit Manipulation",
  "Greedy",
  "Trie"
];

function Practice({ darkMode }) {
  const [questionsList, setQuestionsList] = useState(
    () => initialQuestions.map(q => ({ ...q, solved: false }))
  );
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [categorySearchTerm, setCategorySearchTerm] = useState("");
  const [problemSearchTerm, setProblemSearchTerm] = useState("");

  const handleCheckboxChange = (id) => {
    setQuestionsList(prevList =>
      prevList.map(q =>
        q.id === id ? { ...q, solved: !q.solved } : q
      )
    );
  };

  const filteredCategories = allCategories.filter(cat =>
    cat.toLowerCase().includes(categorySearchTerm.toLowerCase())
  );

  const filteredQuestions = questionsList.filter((q) => {
    if (expandedCategory && q.category !== expandedCategory) {
      return false;
    }
    
    if (selectedDifficulty && q.difficulty !== selectedDifficulty) {
      return false;
    }
    
    if (problemSearchTerm && !q.title.toLowerCase().includes(problemSearchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const totalQuestions = questionsList.length;
  const solvedQuestions = questionsList.filter(q => q.solved).length;
  const completionPercentage = totalQuestions > 0 ? Math.round((solvedQuestions / totalQuestions) * 100) : 0;

  const difficultyStats = {
    Easy: { total: questionsList.filter(q => q.difficulty === "Easy").length, solved: questionsList.filter(q => q.difficulty === "Easy" && q.solved).length },
    Medium: { total: questionsList.filter(q => q.difficulty === "Medium").length, solved: questionsList.filter(q => q.difficulty === "Medium" && q.solved).length },
    Hard: { total: questionsList.filter(q => q.difficulty === "Hard").length, solved: questionsList.filter(q => q.difficulty === "Hard" && q.solved).length },
  };

  const difficultyColors = {
    Easy: '#22C55E', // Green
    Medium: '#F97316', // Orange
    Hard: '#EF4444' // Red
  };

  const getDifficultyColorClass = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return darkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-700";
      case "Medium":
        return darkMode ? "bg-pink-900 text-pink-300" : "bg-pink-100 text-pink-700";
      case "Hard":
        return darkMode ? "bg-red-900 text-red-300" : "bg-red-100 text-red-700";
      default:
        return darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-200 text-gray-800";
    }
  };

  const getCategoryColorClass = (category) => {
    switch (category) {
      case "Arrays":
        return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
      case "Binary Search":
      case "Binary Search on 2D Arrays":
        return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
      case "Strings":
        return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
      case "Linked List":
        return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
      case "Recursion":
        return darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-100 text-purple-700";
      case "Stack and Queue":
        return darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100 text-yellow-700";
      case "Sliding Window":
        return darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100 text-blue-700";
      case "Heap":
        return darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100 text-yellow-700"
      case "Binary Tree":
        return darkMode ? "bg-rose-900 text-rose-200" : "bg-rose-100 text-rose-700";
      case "BST":
        return darkMode ? "bg-violet-900 text-violet-200" : "bg-violet-100 text-violet-700";
      case "Trie":
        return darkMode ? "bg-amber-900 text-amber-200" : "bg-amber-100 text-amber-700";
      case "DP":
        return darkMode ? "bg-lime-900 text-lime-200" : "bg-lime-100 text-lime-700";
      case "Greedy":
        return darkMode ? "bg-emerald-900 text-emerald-200" : "bg-emerald-100 text-emerald-700";
      case "Graphs":
        return darkMode ? "bg-indigo-900 text-indigo-200" : "bg-indigo-100 text-indigo-700";
      case "Bit Manipulation":
        return darkMode ? "bg-pink-900 text-pink-200" : "bg-pink-100 text-pink-700";
      default:
        return darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div
      className={`flex min-h-screen transition-colors duration-500 pt-20 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
    >
      {/* Sidebar */}
      <div className={`w-72 border-r p-4 transition-colors duration-500 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
        <h1 className="text-lg font-bold mb-4">Filters</h1>
        <div className="relative mb-6">
          <Search className={`absolute left-3 top-2.5 w-4 h-4 ${darkMode ? "text-purple-300" : "text-purple-500"}`} />
          <input
            type="text"
            placeholder="Search category..."
            className={`w-full pl-9 pr-3 py-2 rounded-md text-sm outline-none transition-colors duration-300 ${darkMode ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-400" : "bg-purple-50 border border-purple-200 text-black focus:ring-2 focus:ring-purple-500"}`}
            value={categorySearchTerm}
            onChange={(e) => setCategorySearchTerm(e.target.value)}
          />
        </div>
        <h2 className="font-semibold text-base mb-3">Category</h2>
        <ul className="space-y-3">
          {filteredCategories.map((cat) => (
            <li key={cat}>
              <div 
                className={`flex items-center space-x-2 cursor-pointer p-2 rounded-md ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}
              >
                <span className={`font-medium ${expandedCategory === cat ? "text-purple-600" : "text-purple-500"}`}>
                  {cat}
                </span>
                <span className="ml-auto text-gray-500">
                  {expandedCategory === cat ? "v" : ">"}
                </span>
              </div>
              {expandedCategory === cat && (
                <div className="ml-6 mt-2 space-y-2">
                  {["Easy", "Medium", "Hard"].map((diff) => (
                    <div 
                      key={diff} 
                      className={`flex items-center space-x-2 cursor-pointer p-1 rounded-md ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                      onClick={() => setSelectedDifficulty(selectedDifficulty === diff ? null : diff)}
                    >
                      <span className={`text-sm font-medium ${selectedDifficulty === diff ? (darkMode ? "text-green-300" : "text-green-700") : (darkMode ? "text-gray-400" : "text-gray-600")}`}>
                        {diff}
                      </span>
                      <span className="ml-auto text-gray-500">
                        {selectedDifficulty === diff ? "v" : ">"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Content */}
      <div className="flex-1 p-6">
        {/* Progress Section */}
        <div className={`p-6 rounded-lg mb-6 shadow-md transition-colors duration-500 ${darkMode ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"}`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Progress</h2>
          </div>
          <div className="flex items-center space-x-6">
            {/* Total Progress */}
            <div className="flex flex-col items-start min-w-[120px]">
              <span className="text-2xl font-bold">{solvedQuestions} / {totalQuestions}</span>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-800"}`}>Total Progress</p>
            </div>
            
            {/* Circle and percentage */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 relative">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className={`stroke-current ${darkMode ? "text-gray-700" : "text-gray-300"}`} strokeWidth="6" fill="transparent" r="30" cx="40" cy="40" />
                  <circle 
                    className="stroke-current text-orange-500" 
                    strokeWidth="6" 
                    strokeDasharray={30 * 2 * Math.PI} 
                    strokeDashoffset={30 * 2 * Math.PI - (completionPercentage / 100) * (30 * 2 * Math.PI)} 
                    strokeLinecap="round" 
                    fill="transparent" 
                    r="30" cx="40" cy="40" 
                  />
                </svg>
                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-lg ${darkMode ? "text-white" : "text-gray-900"}`}>{completionPercentage}%</span>
              </div>
            </div>

            {/* Separators and Difficulty Progress */}
            {Object.keys(difficultyStats).map(diff => (
              <div key={diff} className="flex-1 flex flex-col items-center px-6 border-l border-gray-700 first:border-l-0">
                <span className={`font-semibold ${darkMode ? "text-gray-300" : "text-gray-900"}`}>{diff}</span>
                <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-800"}`}>{difficultyStats[diff].solved} / {difficultyStats[diff].total} completed</p>
                <div className={`w-28 h-2 mt-1 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`}>
                  <div 
                    className={`h-full rounded-full`} 
                    style={{ 
                      width: `${(difficultyStats[diff].solved / difficultyStats[diff].total) * 100}%`,
                      backgroundColor: difficultyColors[diff] 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">Practice Problems</h2>
        <div className="relative mb-4 w-1/2">
          <Search className={`absolute left-3 top-2.5 w-4 h-4 ${darkMode ? "text-purple-300" : "text-purple-500"}`} />
          <input
            type="text"
            placeholder="Search problems..."
            className={`w-full pl-9 pr-3 py-2 rounded-md text-sm outline-none transition-colors duration-300 ${darkMode ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-400" : "bg-purple-50 border border-purple-200 text-black focus:ring-2 focus:ring-purple-500"}`}
            value={problemSearchTerm}
            onChange={(e) => setProblemSearchTerm(e.target.value)}
          />
        </div>
        {filteredQuestions.length === 0 ? (
          <p className={`text-gray-500 ${darkMode ? "dark:text-gray-400" : ""}`}>No problems found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className={`w-full border rounded-lg transition-colors duration-500 ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
              <thead className={darkMode ? "bg-gray-700" : "bg-gray-100"}>
                <tr>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Problem Title</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-left">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((q) => (
                  <tr key={q.id} className={`border-t ${darkMode ? "border-gray-700 hover:bg-gray-800" : "border-gray-200 hover:bg-gray-50"}`}>
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={q.solved}
                        onChange={() => handleCheckboxChange(q.id)}
                        className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
                      />
                    </td>
                    <td className="p-3">
                      <a href={q.link} target="_blank" rel="noopener noreferrer" className={`font-medium ${darkMode ? "text-gray-200 hover:text-purple-400" : "text-gray-900 hover:text-purple-600"}`}>
                        {q.title}
                      </a>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-sm rounded-full ${getCategoryColorClass(q.category)}`}>
                        {q.category}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-sm rounded-full ${getDifficultyColorClass(q.difficulty)}`}>
                        {q.difficulty}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Practice;