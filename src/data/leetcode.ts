import type { LeetCodeProblem } from '@/types/leetcode'

// ==================== LeetCode Top 100 热门题目 — 首批 30 题 ====================
// 覆盖：数组、链表、字符串、二叉树、动态规划、回溯、栈/队列、二分查找、滑动窗口、贪心等核心算法

export const leetcodeProblems: LeetCodeProblem[] = [

  // ==================== 1. 两数之和 (Two Sum) ====================
  {
    id: 'lc-001',
    leetcodeNumber: 1,
    title: 'Two Sum',
    titleCn: '两数之和',
    difficulty: 'easy',
    tags: ['Array', 'Hash Table'],
    description: `给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。\n\n你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。你可以按任意顺序返回答案。`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: '因为 nums[0] + nums[1] == 9，返回 [0, 1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]' },
    ],
    solutions: [
      {
        approach: '暴力枚举',
        code: `function twoSum(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j]
      }
    }
  }
  return []
}`,
        explanation: '双重循环遍历所有数对，检查是否和为 target。简单直观但效率低。',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '哈希表（一次遍历）',
        code: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]
    if (map.has(complement)) {
      return [map.get(complement)!, i]
    }
    map.set(nums[i], i)
  }
  return []
}`,
        explanation: '遍历数组时，用哈希表存储已遍历元素的值和索引。对于每个元素，检查 target - nums[i] 是否已在哈希表中。空间换时间，一次遍历即可。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['是否存在时间复杂度小于 O(n²) 的算法？', '能否用空间换时间？'],
    leetcodeUrl: 'https://leetcode.cn/problems/two-sum/',
    visualization: {
      type: 'array',
      title: '哈希表解法',
      initialData: [2, 7, 11, 15],
      steps: [
        { description: '初始数组：nums = [2, 7, 11, 15]，target = 9，创建空哈希表', elements: [2, 7, 11, 15], highlights: [], pointers: [] },
        { description: 'i=0：nums[0]=2，查找 9-2=7 是否在哈希表中 → 不在，将 2 加入哈希表', elements: [2, 7, 11, 15], highlights: [{ index: 0, color: 'primary' }], pointers: [{ name: 'i', index: 0, color: 'blue' }] },
        { description: 'i=1：nums[1]=7，查找 9-7=2 是否在哈希表中 → 找到了！返回 [0, 1]', elements: [2, 7, 11, 15], highlights: [{ index: 0, color: 'success' }, { index: 1, color: 'success' }], pointers: [{ name: 'i', index: 1, color: 'blue' }, { name: '匹配', index: 0, color: 'green' }] },
      ],
    },
  },

  // ==================== 2. 两数相加 (Add Two Numbers) ====================
  {
    id: 'lc-002',
    leetcodeNumber: 2,
    title: 'Add Two Numbers',
    titleCn: '两数相加',
    difficulty: 'medium',
    tags: ['Linked List', 'Math', 'Recursion'],
    description: `给你两个非空的链表，表示两个非负的整数。它们每位数字都是按照逆序的方式存储的，并且每个节点只能存储一位数字。\n\n请你将两个数相加，并以相同形式返回一个表示和的链表。你可以假设除了数字 0 之外，这两个数都不会以 0 开头。`,
    examples: [
      { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]', explanation: '342 + 465 = 807' },
      { input: 'l1 = [0], l2 = [0]', output: '[0]' },
      { input: 'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]', output: '[8,9,9,9,0,0,0,1]' },
    ],
    solutions: [
      {
        approach: '模拟加法（迭代）',
        code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val
    this.next = next === undefined ? null : next
  }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let curr = dummy
  let carry = 0

  while (l1 || l2 || carry) {
    const sum = (l1?.val ?? 0) + (l2?.val ?? 0) + carry
    carry = Math.floor(sum / 10)
    curr.next = new ListNode(sum % 10)
    curr = curr.next
    l1 = l1?.next ?? null
    l2 = l2?.next ?? null
  }

  return dummy.next
}`,
        explanation: '模拟竖式加法，从最低位开始逐位相加。维护进位 carry。使用哨兵节点简化头节点处理。',
        timeComplexity: 'O(max(m, n))',
        spaceComplexity: 'O(1)（不计返回值）',
      },
    ],
    hints: ['注意进位 carry 的处理', '两个链表可能长度不同', '最后可能还有进位需要新增节点'],
    leetcodeUrl: 'https://leetcode.cn/problems/add-two-numbers/',
  },

  // ==================== 3. 无重复字符的最长子串 ====================
  {
    id: 'lc-003',
    leetcodeNumber: 3,
    title: 'Longest Substring Without Repeating Characters',
    titleCn: '无重复字符的最长子串',
    difficulty: 'medium',
    tags: ['String', 'Hash Table', 'Sliding Window'],
    description: `给定一个字符串 s，请你找出其中不含有重复字符的最长子串的长度。`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: '因为无重复字符的最长子串是 "abc"，所以其长度为 3' },
      { input: 's = "bbbbb"', output: '1', explanation: '因为无重复字符的最长子串是 "b"，所以其长度为 1' },
      { input: 's = "pwwkew"', output: '3', explanation: '因为无重复字符的最长子串是 "wke"，所以其长度为 3' },
    ],
    solutions: [
      {
        approach: '滑动窗口 + 哈希表',
        code: `function lengthOfLongestSubstring(s: string): number {
  const map = new Map<string, number>()
  let left = 0
  let maxLen = 0

  for (let right = 0; right < s.length; right++) {
    const char = s[right]
    // 如果字符已存在且在窗口内，移动左指针
    if (map.has(char) && map.get(char)! >= left) {
      left = map.get(char)! + 1
    }
    map.set(char, right)
    maxLen = Math.max(maxLen, right - left + 1)
  }

  return maxLen
}`,
        explanation: '维护滑动窗口 [left, right]，窗口内字符不重复。右指针逐个扩展，遇到重复字符时左指针跳到重复字符的下一个位置。用哈希表记录每个字符最近出现的位置。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, 128))',
      },
    ],
    hints: ['滑动窗口的左右边界如何移动？', '如何快速判断字符是否在窗口内？'],
    leetcodeUrl: 'https://leetcode.cn/problems/longest-substring-without-repeating-characters/',
    visualization: {
      type: 'array',
      title: '滑动窗口（以 "abcabcbb" 为例）',
      initialData: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'],
      steps: [
        { description: 'right=0（a），窗口=[a]，无重复，maxLen=1', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 0, color: 'primary' }], pointers: [{ name: 'L', index: 0, color: 'blue' }, { name: 'R', index: 0, color: 'green' }] },
        { description: 'right=1（b），窗口=[a,b]，无重复，maxLen=2', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 0, color: 'default' }, { index: 1, color: 'primary' }], pointers: [{ name: 'L', index: 0, color: 'blue' }, { name: 'R', index: 1, color: 'green' }] },
        { description: 'right=2（c），窗口=[a,b,c]，无重复，maxLen=3', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 0, color: 'default' }, { index: 1, color: 'default' }, { index: 2, color: 'primary' }], pointers: [{ name: 'L', index: 0, color: 'blue' }, { name: 'R', index: 2, color: 'green' }] },
        { description: 'right=3（a），发现重复！left 跳到 a 上次出现位置+1=1，窗口=[b,c,a]，maxLen=3', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 0, color: 'danger' }, { index: 1, color: 'default' }, { index: 2, color: 'default' }, { index: 3, color: 'primary' }], pointers: [{ name: 'L', index: 1, color: 'blue' }, { name: 'R', index: 3, color: 'green' }] },
        { description: 'right=4（b），发现重复！left 跳到 2，窗口=[c,a,b]', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 2, color: 'default' }, { index: 3, color: 'default' }, { index: 4, color: 'primary' }], pointers: [{ name: 'L', index: 2, color: 'blue' }, { name: 'R', index: 4, color: 'green' }] },
        { description: '最终 maxLen = 3，最长无重复子串为 "abc"', elements: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'], highlights: [{ index: 0, color: 'success' }, { index: 1, color: 'success' }, { index: 2, color: 'success' }], pointers: [] },
      ],
    },
  },

  // ==================== 5. 最长回文子串 ====================
  {
    id: 'lc-005',
    leetcodeNumber: 5,
    title: 'Longest Palindromic Substring',
    titleCn: '最长回文子串',
    difficulty: 'medium',
    tags: ['String', 'Dynamic Programming', 'Two Pointers'],
    description: `给你一个字符串 s，找到 s 中最长的回文子串。`,
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" 同样是符合题意的答案' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    solutions: [
      {
        approach: '中心扩展法',
        code: `function longestPalindrome(s: string): string {
  if (s.length < 2) return s

  let start = 0
  let maxLen = 1

  function expandAroundCenter(left: number, right: number): void {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      const len = right - left + 1
      if (len > maxLen) {
        maxLen = len
        start = left
      }
      left--
      right++
    }
  }

  for (let i = 0; i < s.length; i++) {
    expandAroundCenter(i, i)     // 奇数长度回文
    expandAroundCenter(i, i + 1) // 偶数长度回文
  }

  return s.substring(start, start + maxLen)
}`,
        explanation: '遍历每个字符作为中心，向两边扩展。分奇数和偶数两种中心。遇到更大的回文串时更新起止位置。',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '动态规划',
        code: `function longestPalindrome(s: string): string {
  const n = s.length
  if (n < 2) return s

  const dp: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false))
  let start = 0
  let maxLen = 1

  // 长度为 1 的都是回文
  for (let i = 0; i < n; i++) dp[i][i] = true

  // 按子串长度递推
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1
      if (s[i] === s[j]) {
        if (len === 2) {
          dp[i][j] = true
        } else {
          dp[i][j] = dp[i + 1][j - 1]
        }
      }
      if (dp[i][j] && len > maxLen) {
        start = i
        maxLen = len
      }
    }
  }

  return s.substring(start, start + maxLen)
}`,
        explanation: 'dp[i][j] 表示 s[i..j] 是否为回文串。状态转移：dp[i][j] = s[i]===s[j] && (j-i<2 || dp[i+1][j-1])。按子串长度从小到大递推。',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n²)',
      },
    ],
    hints: ['回文串有两种中心：单字符和双字符', 'Manacher 算法可以做到 O(n)'],
    leetcodeUrl: 'https://leetcode.cn/problems/longest-palindromic-substring/',
  },

  // ==================== 11. 盛最多水的容器 ====================
  {
    id: 'lc-011',
    leetcodeNumber: 11,
    title: 'Container With Most Water',
    titleCn: '盛最多水的容器',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    description: `给定一个长度为 n 的整数数组 height。有 n 条垂线，第 i 条线的两个端点是 (i, 0) 和 (i, height[i])。\n\n找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。返回容器可以储存的最大水量。`,
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: '选择索引 1 和索引 8，宽度为 7，高度为 min(8,7)=7，面积为 49' },
      { input: 'height = [1,1]', output: '1' },
    ],
    solutions: [
      {
        approach: '双指针（贪心）',
        code: `function maxArea(height: number[]): number {
  let left = 0
  let right = height.length - 1
  let maxArea = 0

  while (left < right) {
    const h = Math.min(height[left], height[right])
    const w = right - left
    maxArea = Math.max(maxArea, h * w)

    // 移动较矮的指针（贪心：保留较高的柱子）
    if (height[left] < height[right]) {
      left++
    } else {
      right--
    }
  }

  return maxArea
}`,
        explanation: '双指针从两端向中间收缩。每次移动较矮的指针，因为容器高度由短板决定，移动高板不会增加面积。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['面积 = 宽度 × min(左高, 右高)', '移动较矮的指针是贪心策略'],
    leetcodeUrl: 'https://leetcode.cn/problems/container-with-most-water/',
    visualization: {
      type: 'array',
      title: '双指针（以 [1,8,6,2,5,4,8,3,7] 为例）',
      initialData: [1, 8, 6, 2, 5, 4, 8, 3, 7],
      steps: [
        { description: '初始：left=0（高1），right=8（高7），面积=min(1,7)×8=8', elements: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlights: [{ index: 0, color: 'primary' }, { index: 8, color: 'primary' }], pointers: [{ name: 'L', index: 0, color: 'blue' }, { name: 'R', index: 8, color: 'red' }] },
        { description: '左矮→右移 left=1（高8），面积=min(8,7)×7=49 > 8，更新最大面积', elements: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlights: [{ index: 1, color: 'success' }, { index: 8, color: 'primary' }], pointers: [{ name: 'L', index: 1, color: 'blue' }, { name: 'R', index: 8, color: 'red' }] },
        { description: '右矮→左移 right=7（高3），面积=min(8,3)×6=18 < 49', elements: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlights: [{ index: 1, color: 'primary' }, { index: 7, color: 'warning' }], pointers: [{ name: 'L', index: 1, color: 'blue' }, { name: 'R', index: 7, color: 'red' }] },
        { description: '继续移动...right=6（高8），面积=min(8,8)×5=40 < 49', elements: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlights: [{ index: 1, color: 'primary' }, { index: 6, color: 'warning' }], pointers: [{ name: 'L', index: 1, color: 'blue' }, { name: 'R', index: 6, color: 'red' }] },
        { description: '最终 left ≥ right 退出，最大面积 = 49', elements: [1, 8, 6, 2, 5, 4, 8, 3, 7], highlights: [{ index: 1, color: 'success' }, { index: 8, color: 'success' }], pointers: [] },
      ],
    },
  },

  // ==================== 15. 三数之和 ====================
  {
    id: 'lc-015',
    leetcodeNumber: 15,
    title: '3Sum',
    titleCn: '三数之和',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `给你一个整数数组 nums，判断是否存在三元组 [nums[i], nums[j], nums[k]] 满足 i != j、i != k 且 j != k，同时还满足 nums[i] + nums[j] + nums[k] == 0。请你返回所有和为 0 且不重复的三元组。`,
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' },
      { input: 'nums = [0,0,0]', output: '[[0,0,0]]' },
    ],
    solutions: [
      {
        approach: '排序 + 双指针',
        code: `function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b)
  const result: number[][] = []

  for (let i = 0; i < nums.length - 2; i++) {
    // 跳过重复元素
    if (i > 0 && nums[i] === nums[i - 1]) continue
    // 剪枝：最小的三个数之和 > 0
    if (nums[i] + nums[i + 1] + nums[i + 2] > 0) break
    // 剪枝：当前数 + 最大的两个数 < 0
    if (nums[i] + nums[nums.length - 2] + nums[nums.length - 1] < 0) continue

    let left = i + 1
    let right = nums.length - 1

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        // 跳过重复
        while (left < right && nums[left] === nums[left + 1]) left++
        while (left < right && nums[right] === nums[right - 1]) right--
        left++
        right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }

  return result
}`,
        explanation: '固定第一个数，在剩余部分用双指针找两数之和为 -nums[i]。排序后可以跳过重复元素避免重复解，同时利用有序性进行剪枝优化。',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)（不计排序栈空间和返回值）',
      },
    ],
    hints: ['如何避免重复解？排序后跳过重复元素', '固定一个数后，问题退化为两数之和'],
    leetcodeUrl: 'https://leetcode.cn/problems/3sum/',
    visualization: {
      type: 'array',
      title: '排序 + 双指针（以 nums=[-1,0,1,2,-1,-4] 为例）',
      initialData: [-4, -1, -1, 0, 1, 2],
      steps: [
        { description: '排序后：[-4, -1, -1, 0, 1, 2]，固定 i=0（-4），设 left=1，right=5', elements: [-4, -1, -1, 0, 1, 2], highlights: [{ index: 0, color: 'primary' }], pointers: [{ name: 'i', index: 0, color: 'blue' }, { name: 'L', index: 1, color: 'green' }, { name: 'R', index: 5, color: 'red' }] },
        { description: '-4 + (-1) + 2 = -3 < 0，和太小，left++ 移到 2', elements: [-4, -1, -1, 0, 1, 2], highlights: [{ index: 0, color: 'primary' }, { index: 1, color: 'warning' }, { index: 5, color: 'warning' }], pointers: [{ name: 'i', index: 0, color: 'blue' }, { name: 'L', index: 2, color: 'green' }, { name: 'R', index: 5, color: 'red' }] },
        { description: 'i=1（-1），left=2，right=5：-1+(-1)+2=0 ✓ 找到 [-1,-1,2]！跳过重复后 left=3, right=4', elements: [-4, -1, -1, 0, 1, 2], highlights: [{ index: 1, color: 'primary' }, { index: 2, color: 'success' }, { index: 5, color: 'success' }], pointers: [{ name: 'i', index: 1, color: 'blue' }, { name: 'L', index: 3, color: 'green' }, { name: 'R', index: 4, color: 'red' }] },
        { description: '-1+0+1=0 ✓ 找到 [-1,0,1]！继续移动指针，left > right 结束', elements: [-4, -1, -1, 0, 1, 2], highlights: [{ index: 1, color: 'primary' }, { index: 3, color: 'success' }, { index: 4, color: 'success' }], pointers: [{ name: 'i', index: 1, color: 'blue' }, { name: 'L', index: 3, color: 'green' }, { name: 'R', index: 4, color: 'red' }] },
      ],
    },
  },

  // ==================== 19. 删除链表的倒数第 N 个结点 ====================
  {
    id: 'lc-019',
    leetcodeNumber: 19,
    title: 'Remove Nth Node From End of List',
    titleCn: '删除链表的倒数第 N 个结点',
    difficulty: 'medium',
    tags: ['Linked List', 'Two Pointers'],
    description: `给你一个链表，删除链表的倒数第 n 个结点，并且返回链表的头结点。`,
    examples: [
      { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
      { input: 'head = [1], n = 1', output: '[]' },
      { input: 'head = [1,2], n = 1', output: '[1]' },
    ],
    solutions: [
      {
        approach: '快慢指针（一次遍历）',
        code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val
    this.next = next === undefined ? null : next
  }
}

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head)
  let fast: ListNode | null = dummy
  let slow: ListNode | null = dummy

  // fast 先走 n + 1 步
  for (let i = 0; i <= n; i++) {
    fast = fast!.next
  }

  // fast 和 slow 同时走，直到 fast 到末尾
  while (fast) {
    fast = fast.next
    slow = slow!.next
  }

  // slow 指向待删除节点的前驱
  slow!.next = slow!.next!.next

  return dummy.next
}`,
        explanation: '快指针先走 n+1 步，然后快慢指针同时走。当快指针到末尾时，慢指针正好在倒数第 n+1 个节点（待删除节点的前驱）。使用哨兵节点简化边界处理。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['使用哨兵节点简化头节点删除的边界情况', '快慢指针的间距是关键'],
    leetcodeUrl: 'https://leetcode.cn/problems/remove-nth-node-from-end-of-list/',
  },

  // ==================== 20. 有效的括号 ====================
  {
    id: 'lc-020',
    leetcodeNumber: 20,
    title: 'Valid Parentheses',
    titleCn: '有效的括号',
    difficulty: 'easy',
    tags: ['String', 'Stack'],
    description: `给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串 s，判断字符串是否有效。\n\n有效字符串需满足：\n1. 左括号必须用相同类型的右括号闭合。\n2. 左括号必须以正确的顺序闭合。\n3. 每个右括号都有一个对应的相同类型的左括号。`,
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
      { input: 's = "([])"', output: 'true' },
    ],
    solutions: [
      {
        approach: '栈',
        code: `function isValid(s: string): boolean {
  const stack: string[] = []
  const pairs: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
  }

  for (const char of s) {
    if (char in pairs) {
      // 右括号：检查栈顶是否匹配
      if (stack.pop() !== pairs[char]) {
        return false
      }
    } else {
      // 左括号：入栈
      stack.push(char)
    }
  }

  return stack.length === 0
}`,
        explanation: '遇到左括号入栈，遇到右括号检查栈顶是否匹配。最后栈为空说明所有括号都正确闭合。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['栈是处理括号匹配的标准数据结构', '注意最后栈必须为空'],
    leetcodeUrl: 'https://leetcode.cn/problems/valid-parentheses/',
  },

  // ==================== 21. 合并两个有序链表 ====================
  {
    id: 'lc-021',
    leetcodeNumber: 21,
    title: 'Merge Two Sorted Lists',
    titleCn: '合并两个有序链表',
    difficulty: 'easy',
    tags: ['Linked List', 'Recursion'],
    description: `将两个升序链表合并为一个新的升序链表并返回。新链表是通过拼接给定的两个链表的所有节点组成的。`,
    examples: [
      { input: 'l1 = [1,2,4], l2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'l1 = [], l2 = []', output: '[]' },
      { input: 'l1 = [], l2 = [0]', output: '[0]' },
    ],
    solutions: [
      {
        approach: '迭代（哨兵节点）',
        code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val
    this.next = next === undefined ? null : next
  }
}

function mergeTwoLists(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let curr = dummy

  while (l1 && l2) {
    if (l1.val <= l2.val) {
      curr.next = l1
      l1 = l1.next
    } else {
      curr.next = l2
      l2 = l2.next
    }
    curr = curr.next
  }

  curr.next = l1 ?? l2
  return dummy.next
}`,
        explanation: '比较两个链表当前节点，取较小者接入结果链表。其中一个链表遍历完后，将剩余部分直接拼接。',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '递归',
        code: `function mergeTwoLists(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  if (!l1) return l2
  if (!l2) return l1

  if (l1.val <= l2.val) {
    l1.next = mergeTwoLists(l1.next, l2)
    return l1
  } else {
    l2.next = mergeTwoLists(l1, l2.next)
    return l2
  }
}`,
        explanation: '递归思想：每次取较小节点，递归合并剩余部分。代码简洁优雅。',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)（递归栈）',
      },
    ],
    hints: ['哨兵节点可以避免对头节点的特殊处理', '递归写法更简洁但注意栈溢出'],
    leetcodeUrl: 'https://leetcode.cn/problems/merge-two-sorted-lists/',
  },

  // ==================== 22. 括号生成 ====================
  {
    id: 'lc-022',
    leetcodeNumber: 22,
    title: 'Generate Parentheses',
    titleCn: '括号生成',
    difficulty: 'medium',
    tags: ['String', 'Backtracking', 'Dynamic Programming'],
    description: `数字 n 代表生成括号的对数，请你设计一个函数，用于能够生成所有可能的并且有效的括号组合。`,
    examples: [
      { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
      { input: 'n = 1', output: '["()"]' },
    ],
    solutions: [
      {
        approach: '回溯（DFS）',
        code: `function generateParenthesis(n: number): string[] {
  const result: string[] = []

  function backtrack(current: string, open: number, close: number): void {
    // 括号用完，得到有效组合
    if (current.length === n * 2) {
      result.push(current)
      return
    }

    // 还可以放左括号
    if (open < n) {
      backtrack(current + '(', open + 1, close)
    }

    // 右括号数小于左括号数时可以放右括号
    if (close < open) {
      backtrack(current + ')', open, close + 1)
    }
  }

  backtrack('', 0, 0)
  return result
}`,
        explanation: '回溯有两个约束条件：1) 左括号数 < n 时可以加左括号；2) 右括号数 < 左括号数时可以加右括号。当长度达到 2n 时得到一个有效组合。',
        timeComplexity: 'O(4ⁿ / √n)（卡特兰数）',
        spaceComplexity: 'O(n)（递归栈）',
      },
    ],
    hints: ['有效的括号组合 = 卡特兰数', '回溯时保证右括号不超过左括号数'],
    leetcodeUrl: 'https://leetcode.cn/problems/generate-parentheses/',
  },

  // ==================== 23. 合并 K 个升序链表 ====================
  {
    id: 'lc-023',
    leetcodeNumber: 23,
    title: 'Merge k Sorted Lists',
    titleCn: '合并 K 个升序链表',
    difficulty: 'hard',
    tags: ['Linked List', 'Heap', 'Divide and Conquer'],
    description: `给你一个链表数组，每个链表都已经按升序排列。请你将所有链表合并到一个升序链表中，返回合并后的链表。`,
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' },
      { input: 'lists = [[]]', output: '[]' },
    ],
    solutions: [
      {
        approach: '最小堆',
        code: `function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  // 小顶堆：按节点值排序
  const minHeap = new MinPriorityQueue<ListNode>({ priority: (node) => node.val })

  // 所有非空链表的头节点入堆
  for (const head of lists) {
    if (head) minHeap.enqueue(head)
  }

  const dummy = new ListNode(0)
  let curr = dummy

  while (!minHeap.isEmpty()) {
    const node = minHeap.dequeue()!.element
    curr.next = node
    curr = curr.next
    if (node.next) {
      minHeap.enqueue(node.next)
    }
  }

  return dummy.next
}`,
        explanation: '维护一个小顶堆，每次取出值最小的节点加入结果链表，然后将该节点的 next 入堆。重复直到堆为空。',
        timeComplexity: 'O(N log k)，N 为总节点数，k 为链表数',
        spaceComplexity: 'O(k)',
      },
      {
        approach: '分治合并',
        code: `function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  if (lists.length === 0) return null

  // 两两合并
  function merge(lists: Array<ListNode | null>, left: number, right: number): ListNode | null {
    if (left === right) return lists[left]
    const mid = (left + right) >> 1
    const l1 = merge(lists, left, mid)
    const l2 = merge(lists, mid + 1, right)
    return mergeTwoLists(l1, l2)
  }

  return merge(lists, 0, lists.length - 1)
}

function mergeTwoLists(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  if (!l1) return l2
  if (!l2) return l1
  if (l1.val <= l2.val) {
    l1.next = mergeTwoLists(l1.next, l2)
    return l1
  }
  l2.next = mergeTwoLists(l1, l2.next)
  return l2
}`,
        explanation: '分治法：将 k 个链表两两配对合并，每次合并后链表数减半，直到只剩一个。类似归并排序的思路。',
        timeComplexity: 'O(N log k)',
        spaceComplexity: 'O(log k)（递归栈）',
      },
    ],
    hints: ['k 个链表中每次取最小值 → 堆', '分治法可以将 k 轮合并优化为 log k 轮'],
    leetcodeUrl: 'https://leetcode.cn/problems/merge-k-sorted-lists/',
  },

  // ==================== 33. 搜索旋转排序数组 ====================
  {
    id: 'lc-033',
    leetcodeNumber: 33,
    title: 'Search in Rotated Sorted Array',
    titleCn: '搜索旋转排序数组',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `整数数组 nums 按升序排列，数组中的值互不相同。在传递给函数之前，nums 在预先未知的某个下标 k 上进行了旋转。\n\n给你旋转后的数组 nums 和一个整数 target，如果 nums 中存在这个目标值 target，则返回它的下标，否则返回 -1。\n\n你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。`,
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
      { input: 'nums = [1], target = 0', output: '-1' },
    ],
    solutions: [
      {
        approach: '二分查找（判断有序区间）',
        code: `function search(nums: number[], target: number): number {
  let left = 0
  let right = nums.length - 1

  while (left <= right) {
    const mid = (left + right) >> 1
    if (nums[mid] === target) return mid

    // 判断哪一半是有序的
    if (nums[left] <= nums[mid]) {
      // 左半部分有序
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1  // target 在左半部分
      } else {
        left = mid + 1   // target 在右半部分
      }
    } else {
      // 右半部分有序
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1   // target 在右半部分
      } else {
        right = mid - 1  // target 在左半部分
      }
    }
  }

  return -1
}`,
        explanation: '旋转数组的特点是：二分后，至少有一半是有序的。判断 target 是否在有序的那一半中，如果是则在有序部分继续二分，否则在另一半继续。',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['二分后，至少有一半是有序的', '利用有序的一半来判断 target 在哪一侧'],
    leetcodeUrl: 'https://leetcode.cn/problems/search-in-rotated-sorted-array/',
  },

  // ==================== 42. 接雨水 ====================
  {
    id: 'lc-042',
    leetcodeNumber: 42,
    title: 'Trapping Rain Water',
    titleCn: '接雨水',
    difficulty: 'hard',
    tags: ['Array', 'Two Pointers', 'Stack', 'Dynamic Programming', 'Monotonic Stack'],
    description: `给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。`,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' },
    ],
    solutions: [
      {
        approach: '双指针（最优解）',
        code: `function trap(height: number[]): number {
  let left = 0
  let right = height.length - 1
  let leftMax = 0
  let rightMax = 0
  let water = 0

  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left]
      } else {
        water += leftMax - height[left]
      }
      left++
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right]
      } else {
        water += rightMax - height[right]
      }
      right--
    }
  }

  return water
}`,
        explanation: '每个位置能接的水量 = min(左侧最高, 右侧最高) - 当前高度。双指针从两端向中间移动，维护左右两侧的最大高度。每次移动较矮的一侧，因为该侧的最大高度已知。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '动态规划（预处理）',
        code: `function trap(height: number[]): number {
  const n = height.length
  if (n === 0) return 0

  // leftMax[i]: i 左侧（含 i）的最大高度
  const leftMax: number[] = Array(n).fill(0)
  leftMax[0] = height[0]
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], height[i])
  }

  // rightMax[i]: i 右侧（含 i）的最大高度
  const rightMax: number[] = Array(n).fill(0)
  rightMax[n - 1] = height[n - 1]
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i])
  }

  let water = 0
  for (let i = 0; i < n; i++) {
    water += Math.min(leftMax[i], rightMax[i]) - height[i]
  }

  return water
}`,
        explanation: '三次遍历：先从左到右记录每个位置左侧最大高度，再从右到左记录右侧最大高度，最后计算每个位置的储水量。思路更直观但空间复杂度较高。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['每个位置的水量取决于左右两侧最高柱子的较小值', '双指针 + 维护左右最大值可以做到 O(1) 空间'],
    leetcodeUrl: 'https://leetcode.cn/problems/trapping-rain-water/',
    visualization: {
      type: 'array',
      title: '双指针（以 [0,1,0,2,1,0,1,3,2,1,2,1] 为例）',
      initialData: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
      steps: [
        { description: '初始：left=0, right=11, leftMax=0, rightMax=0, water=0', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [], pointers: [{ name: 'L', index: 0, color: 'blue' }, { name: 'R', index: 11, color: 'red' }] },
        { description: 'h[0] < h[11]：leftMax=0, h[0]≥leftMax, leftMax=0, water=0, left→1', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [{ index: 0, color: 'default' }], pointers: [{ name: 'L', index: 1, color: 'blue' }, { name: 'R', index: 11, color: 'red' }] },
        { description: 'h[1]=1 ≥ 1, leftMax=1, left→2', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [{ index: 1, color: 'primary' }], pointers: [{ name: 'L', index: 2, color: 'blue' }, { name: 'R', index: 11, color: 'red' }] },
        { description: 'h[2]=0 < leftMax=1, water+=1, left→3', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [{ index: 2, color: 'warning' }], pointers: [{ name: 'L', index: 3, color: 'blue' }, { name: 'R', index: 11, color: 'red' }] },
        { description: 'h[3]=2 ≥ 1, leftMax=2, left→5... 继续移动', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [{ index: 3, color: 'primary' }, { index: 7, color: 'warning' }], pointers: [{ name: 'L', index: 5, color: 'blue' }, { name: 'R', index: 7, color: 'red' }] },
        { description: '最终 water=6，柱子间能接住 6 个单位雨水', elements: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], highlights: [{ index: 2, color: 'success' }, { index: 4, color: 'success' }, { index: 5, color: 'success' }, { index: 6, color: 'success' }], pointers: [] },
      ],
    },
  },

  // ==================== 46. 全排列 ====================
  {
    id: 'lc-046',
    leetcodeNumber: 46,
    title: 'Permutations',
    titleCn: '全排列',
    difficulty: 'medium',
    tags: ['Array', 'Backtracking'],
    description: `给定一个不含重复数字的数组 nums，返回其所有可能的全排列。你可以按任意顺序返回答案。`,
    examples: [
      { input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
      { input: 'nums = [0,1]', output: '[[0,1],[1,0]]' },
      { input: 'nums = [1]', output: '[[1]]' },
    ],
    solutions: [
      {
        approach: '回溯（交换法）',
        code: `function permute(nums: number[]): number[][] {
  const result: number[][] = []

  function backtrack(start: number): void {
    if (start === nums.length) {
      result.push([...nums])
      return
    }

    for (let i = start; i < nums.length; i++) {
      // 交换当前位和待选位
      [nums[start], nums[i]] = [nums[i], nums[start]]
      backtrack(start + 1)
      // 恢复交换
      [nums[start], nums[i]] = [nums[i], nums[start]]
    }
  }

  backtrack(0)
  return result
}`,
        explanation: '固定第 start 位，将后面的每个元素交换到 start 位置，递归处理剩余位置。通过原地交换避免使用额外空间记录已选元素。',
        timeComplexity: 'O(n × n!)',
        spaceComplexity: 'O(n)（递归栈）',
      },
      {
        approach: '回溯（标记数组）',
        code: `function permute(nums: number[]): number[][] {
  const result: number[][] = []
  const used: boolean[] = Array(nums.length).fill(false)

  function backtrack(path: number[]): void {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue
      used[i] = true
      path.push(nums[i])
      backtrack(path)
      path.pop()
      used[i] = false
    }
  }

  backtrack([])
  return result
}`,
        explanation: '使用 used 数组标记已选元素，path 记录当前排列。回溯时撤销选择，恢复状态。',
        timeComplexity: 'O(n × n!)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['回溯是排列/组合问题的标准解法', '交换法可以避免额外空间开销'],
    leetcodeUrl: 'https://leetcode.cn/problems/permutations/',
  },

  // ==================== 49. 字母异位词分组 ====================
  {
    id: 'lc-049',
    leetcodeNumber: 49,
    title: 'Group Anagrams',
    titleCn: '字母异位词分组',
    difficulty: 'medium',
    tags: ['String', 'Hash Table', 'Sorting'],
    description: `给你一个字符串数组，请你将字母异位词组合在一起。可以按任意顺序返回结果列表。\n\n字母异位词是由重新排列源单词的所有字母得到的一个新单词。`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
      { input: 'strs = ["a"]', output: '[["a"]]' },
    ],
    solutions: [
      {
        approach: '排序 + 哈希表',
        code: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>()

  for (const str of strs) {
    // 排序后的字符串作为 key
    const key = str.split('').sort().join('')
    if (!map.has(key)) {
      map.set(key, [])
    }
    map.get(key)!.push(str)
  }

  return Array.from(map.values())
}`,
        explanation: '字母异位词排序后完全相同。将排序结果作为哈希表的 key，原字符串加入对应的 value 列表。',
        timeComplexity: 'O(n × k log k)，n 为字符串数量，k 为字符串最大长度',
        spaceComplexity: 'O(n × k)',
      },
      {
        approach: '计数 + 哈希表',
        code: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>()

  for (const str of strs) {
    const count = Array(26).fill(0)
    for (const char of str) {
      count[char.charCodeAt(0) - 97]++
    }
    // 将计数数组转为字符串作为 key
    const key = count.join('#')
    if (!map.has(key)) {
      map.set(key, [])
    }
    map.get(key)!.push(str)
  }

  return Array.from(map.values())
}`,
        explanation: '统计每个字母的出现次数，将计数数组转为字符串作为哈希表的 key。当字符串很长时，这种方式比排序更高效。',
        timeComplexity: 'O(n × k)',
        spaceComplexity: 'O(n × k)',
      },
    ],
    hints: ['字母异位词的核心特征是字母频次相同', '排序或计数都可以作为分组依据'],
    leetcodeUrl: 'https://leetcode.cn/problems/group-anagrams/',
  },

  // ==================== 53. 最大子数组和 ====================
  {
    id: 'lc-053',
    leetcodeNumber: 53,
    title: 'Maximum Subarray',
    titleCn: '最大子数组和',
    difficulty: 'medium',
    tags: ['Array', 'Dynamic Programming', 'Divide and Conquer'],
    description: `给你一个整数数组 nums，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。`,
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: '连续子数组 [4,-1,2,1] 的和最大，为 6' },
      { input: 'nums = [1]', output: '1' },
      { input: 'nums = [5,4,-1,7,8]', output: '23' },
    ],
    solutions: [
      {
        approach: '动态规划（Kadane 算法）',
        code: `function maxSubArray(nums: number[]): number {
  let maxSum = nums[0]
  let currentSum = nums[0]

  for (let i = 1; i < nums.length; i++) {
    // 要么延续之前的子数组，要么从当前元素重新开始
    currentSum = Math.max(nums[i], currentSum + nums[i])
    maxSum = Math.max(maxSum, currentSum)
  }

  return maxSum
}`,
        explanation: 'dp[i] = max(nums[i], dp[i-1] + nums[i])。状态转移：以 i 结尾的最大子数组和，要么延续之前的子数组，要么从当前元素重新开始。空间优化到 O(1)。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '分治法',
        code: `function maxSubArray(nums: number[]): number {
  function divideAndConquer(left: number, right: number): number {
    if (left === right) return nums[left]

    const mid = (left + right) >> 1
    const leftMax = divideAndConquer(left, mid)
    const rightMax = divideAndConquer(mid + 1, right)

    // 跨越中点的最大子数组和
    let crossLeftMax = -Infinity
    let crossLeftSum = 0
    for (let i = mid; i >= left; i--) {
      crossLeftSum += nums[i]
      crossLeftMax = Math.max(crossLeftMax, crossLeftSum)
    }

    let crossRightMax = -Infinity
    let crossRightSum = 0
    for (let i = mid + 1; i <= right; i++) {
      crossRightSum += nums[i]
      crossRightMax = Math.max(crossRightMax, crossRightSum)
    }

    const crossMax = crossLeftMax + crossRightMax
    return Math.max(leftMax, rightMax, crossMax)
  }

  return divideAndConquer(0, nums.length - 1)
}`,
        explanation: '分治法：最大子数组可能完全在左半部分、完全在右半部分、或跨越中点。递归求解三种情况，取最大值。时间复杂度 O(n log n)，不如 Kadane 但展示了分治思想。',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(log n)（递归栈）',
      },
    ],
    hints: ['Kadane 算法是 O(n) 的最优解', '关键：如果之前的和是负数，就从当前元素重新开始'],
    leetcodeUrl: 'https://leetcode.cn/problems/maximum-subarray/',
    visualization: {
      type: 'array',
      title: 'Kadane 算法（以 [-2,1,-3,4,-1,2,1,-5,4] 为例）',
      initialData: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
      steps: [
        { description: 'i=0：curSum=-2, maxSum=-2', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 0, color: 'primary' }], pointers: [{ name: 'i', index: 0, color: 'blue' }] },
        { description: 'i=1：max(1, -2+1)=1，curSum=1, maxSum=1', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 1, color: 'primary' }], pointers: [{ name: 'i', index: 1, color: 'blue' }] },
        { description: 'i=2：max(-3, 1-3)=-2，curSum=-2, maxSum=1', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 2, color: 'warning' }], pointers: [{ name: 'i', index: 2, color: 'blue' }] },
        { description: 'i=3：max(4, -2+4)=4，curSum=4, maxSum=4', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 3, color: 'primary' }], pointers: [{ name: 'i', index: 3, color: 'blue' }] },
        { description: 'i=4：max(-1, 4-1)=3，curSum=3, maxSum=4', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 3, color: 'default' }, { index: 4, color: 'primary' }], pointers: [{ name: 'i', index: 4, color: 'blue' }] },
        { description: 'i=5：max(2, 3+2)=5，curSum=5, maxSum=5', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 3, color: 'default' }, { index: 4, color: 'default' }, { index: 5, color: 'primary' }], pointers: [{ name: 'i', index: 5, color: 'blue' }] },
        { description: 'i=6：max(1, 5+1)=6，curSum=6, maxSum=6 ← 最大子数组 [4,-1,2,1]', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 3, color: 'success' }, { index: 4, color: 'success' }, { index: 5, color: 'success' }, { index: 6, color: 'success' }], pointers: [] },
        { description: '最终 maxSum = 6，子数组为 [4, -1, 2, 1]', elements: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlights: [{ index: 3, color: 'success' }, { index: 4, color: 'success' }, { index: 5, color: 'success' }, { index: 6, color: 'success' }], pointers: [] },
      ],
    },
  },

  // ==================== 55. 跳跃游戏 ====================
  {
    id: 'lc-055',
    leetcodeNumber: 55,
    title: 'Jump Game',
    titleCn: '跳跃游戏',
    difficulty: 'medium',
    tags: ['Array', 'Greedy', 'Dynamic Programming'],
    description: `给你一个非负整数数组 nums，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。\n\n判断你是否能够到达最后一个下标，如果可以，返回 true；否则，返回 false。`,
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', explanation: '可以先跳 1 步到下标 1，再跳 3 步到最后一个下标' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', explanation: '无论怎样都会到达下标 3，该位置最大跳跃长度为 0，无法到达' },
    ],
    solutions: [
      {
        approach: '贪心',
        code: `function canJump(nums: number[]): boolean {
  let maxReach = 0

  for (let i = 0; i < nums.length; i++) {
    // 当前位置不可达
    if (i > maxReach) return false
    // 更新最远可达位置
    maxReach = Math.max(maxReach, i + nums[i])
    // 已经可以到达终点
    if (maxReach >= nums.length - 1) return true
  }

  return true
}`,
        explanation: '维护当前能到达的最远位置 maxReach。遍历时如果当前位置超过了 maxReach，说明无法到达。贪心更新最远可达距离。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['贪心：维护当前能到达的最远位置', '如果某个位置超过了最远可达位置，说明不可达'],
    leetcodeUrl: 'https://leetcode.cn/problems/jump-game/',
  },

  // ==================== 56. 合并区间 ====================
  {
    id: 'lc-056',
    leetcodeNumber: 56,
    title: 'Merge Intervals',
    titleCn: '合并区间',
    difficulty: 'medium',
    tags: ['Array', 'Sorting'],
    description: `以数组 intervals 表示若干个区间的集合，其中单个区间为 intervals[i] = [starti, endi]。请你合并所有重叠的区间，并返回一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间。`,
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explanation: '区间 [1,3] 和 [2,6] 重叠，合并为 [1,6]' },
      { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]' },
    ],
    solutions: [
      {
        approach: '排序 + 合并',
        code: `function merge(intervals: number[][]): number[][] {
  if (intervals.length === 0) return []

  // 按起点排序
  intervals.sort((a, b) => a[0] - b[0])

  const result: number[][] = [intervals[0]]

  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1]
    const curr = intervals[i]

    if (curr[0] <= last[1]) {
      // 有重叠，合并（更新终点为较大值）
      last[1] = Math.max(last[1], curr[1])
    } else {
      // 无重叠，直接加入
      result.push(curr)
    }
  }

  return result
}`,
        explanation: '先按起点排序，然后遍历比较。如果当前区间起点 ≤ 上一个区间的终点，说明重叠，更新终点为两者的最大值。否则作为新区间加入结果。',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)（不计返回值）',
      },
    ],
    hints: ['排序后，重叠的区间一定是连续的', '合并时终点取 max(last[1], curr[1])'],
    leetcodeUrl: 'https://leetcode.cn/problems/merge-intervals/',
  },

  // ==================== 62. 不同路径 ====================
  {
    id: 'lc-062',
    leetcodeNumber: 62,
    title: 'Unique Paths',
    titleCn: '不同路径',
    difficulty: 'medium',
    tags: ['Math', 'Dynamic Programming'],
    description: `一个机器人位于一个 m x n 网格的左上角。机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角。\n\n问总共有多少条不同的路径？`,
    examples: [
      { input: 'm = 3, n = 7', output: '28' },
      { input: 'm = 3, n = 2', output: '3' },
    ],
    solutions: [
      {
        approach: '动态规划',
        code: `function uniquePaths(m: number, n: number): number {
  // dp[i][j] 表示到达 (i, j) 的路径数
  const dp: number[][] = Array.from({ length: m }, () => Array(n).fill(1))

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    }
  }

  return dp[m - 1][n - 1]
}`,
        explanation: 'dp[i][j] = dp[i-1][j] + dp[i][j-1]：到达 (i,j) 的路径数 = 从上方来的路径数 + 从左方来的路径数。第一行和第一列都是 1。',
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(m × n)',
      },
      {
        approach: '组合数学',
        code: `function uniquePaths(m: number, n: number): number {
  // 总共需要走 m+n-2 步，其中选择 m-1 步向下
  // C(m+n-2, m-1) = (m+n-2)! / ((m-1)! * (n-1)!)

  const total = m + n - 2
  const k = Math.min(m - 1, n - 1)
  let result = 1

  for (let i = 1; i <= k; i++) {
    result = result * (total - k + i) / i
  }

  return result
}`,
        explanation: '从 (0,0) 到 (m-1,n-1) 需要走 m+n-2 步，其中 m-1 步向下。问题转化为组合数 C(m+n-2, m-1)。',
        timeComplexity: 'O(min(m, n))',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['dp[i][j] = dp[i-1][j] + dp[i][j-1]', '也可以用组合数学直接计算'],
    leetcodeUrl: 'https://leetcode.cn/problems/unique-paths/',
  },

  // ==================== 64. 最小路径和 ====================
  {
    id: 'lc-064',
    leetcodeNumber: 64,
    title: 'Minimum Path Sum',
    titleCn: '最小路径和',
    difficulty: 'medium',
    tags: ['Array', 'Dynamic Programming', 'Matrix'],
    description: `给定一个包含非负整数的 m x n 网格 grid，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。\n\n说明：每次只能向下或者向右移动一步。`,
    examples: [
      { input: 'grid = [[1,3,1],[1,5,1],[4,2,1]]', output: '7', explanation: '路径 1→3→1→1→1 的总和最小' },
      { input: 'grid = [[1,2,3],[4,5,6]]', output: '12' },
    ],
    solutions: [
      {
        approach: '动态规划（原地修改）',
        code: `function minPathSum(grid: number[][]): number {
  const m = grid.length
  const n = grid[0].length

  // 初始化第一列
  for (let i = 1; i < m; i++) {
    grid[i][0] += grid[i - 1][0]
  }

  // 初始化第一行
  for (let j = 1; j < n; j++) {
    grid[0][j] += grid[0][j - 1]
  }

  // 递推
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1])
    }
  }

  return grid[m - 1][n - 1]
}`,
        explanation: 'dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])。原地修改 grid 避免额外空间开销。',
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['与不同路径相似，只是求最小值而非总路径数', '可以原地修改 grid 节省空间'],
    leetcodeUrl: 'https://leetcode.cn/problems/minimum-path-sum/',
  },

  // ==================== 70. 爬楼梯 ====================
  {
    id: 'lc-070',
    leetcodeNumber: 70,
    title: 'Climbing Stairs',
    titleCn: '爬楼梯',
    difficulty: 'easy',
    tags: ['Math', 'Dynamic Programming'],
    description: `假设你正在爬楼梯。需要 n 阶你才能到达楼顶。\n\n每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶呢？`,
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 或 2' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1' },
    ],
    solutions: [
      {
        approach: '动态规划（滚动数组）',
        code: `function climbStairs(n: number): number {
  if (n <= 2) return n

  let prev2 = 1  // dp[i-2]
  let prev1 = 2  // dp[i-1]

  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2
    prev2 = prev1
    prev1 = curr
  }

  return prev1
}`,
        explanation: 'dp[i] = dp[i-1] + dp[i-2]，本质是斐波那契数列。用滚动数组将空间优化到 O(1)。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '矩阵快速幂 / 通项公式',
        code: `function climbStairs(n: number): number {
  // 斐波那契通项公式：F(n) = (φ^n - ψ^n) / √5
  const sqrt5 = Math.sqrt(5)
  const phi = (1 + sqrt5) / 2
  const psi = (1 - sqrt5) / 2
  return Math.round((Math.pow(phi, n + 1) - Math.pow(psi, n + 1)) / sqrt5)
}`,
        explanation: '利用斐波那契数列的通项公式直接计算，时间复杂度 O(log n)（快速幂）或 O(1)（Math.pow）。',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['这是最经典的 DP 入门题', '本质是斐波那契数列'],
    leetcodeUrl: 'https://leetcode.cn/problems/climbing-stairs/',
  },

  // ==================== 72. 编辑距离 ====================
  {
    id: 'lc-072',
    leetcodeNumber: 72,
    title: 'Edit Distance',
    titleCn: '编辑距离',
    difficulty: 'medium',
    tags: ['String', 'Dynamic Programming'],
    description: `给你两个单词 word1 和 word2，请返回将 word1 转换成 word2 所使用的最少操作数。\n\n你可以对一个单词进行如下三种操作：\n1. 插入一个字符\n2. 删除一个字符\n3. 替换一个字符`,
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3', explanation: 'horse -> rorse (h→r) -> rose (删 r) -> ros (删 e)' },
      { input: 'word1 = "intention", word2 = "execution"', output: '5' },
    ],
    solutions: [
      {
        approach: '动态规划',
        code: `function minDistance(word1: string, word2: string): number {
  const m = word1.length
  const n = word2.length

  // dp[i][j]: word1[0..i-1] 转换为 word2[0..j-1] 的最少操作数
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))

  // 初始化：空字符串的编辑距离
  for (let i = 0; i <= m; i++) dp[i][0] = i  // 全部删除
  for (let j = 0; j <= n; j++) dp[0][j] = j  // 全部插入

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]  // 字符相同，无需操作
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j],     // 删除 word1[i-1]
          dp[i][j - 1],     // 插入 word2[j-1]
          dp[i - 1][j - 1]  // 替换
        ) + 1
      }
    }
  }

  return dp[m][n]
}`,
        explanation: '经典 DP：dp[i][j] 表示 word1 前 i 个字符转换为 word2 前 j 个字符的最少操作数。状态转移：字符相等时 dp[i][j] = dp[i-1][j-1]；不等时取三种操作的最小值 + 1。',
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(m × n)',
      },
    ],
    hints: ['dp[i][j] 的含义要清楚：word1 前 i 个字符 → word2 前 j 个字符', '三种操作对应 dp 表格的三个方向'],
    leetcodeUrl: 'https://leetcode.cn/problems/edit-distance/',
  },

  // ==================== 75. 颜色分类 ====================
  {
    id: 'lc-075',
    leetcodeNumber: 75,
    title: 'Sort Colors',
    titleCn: '颜色分类',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `给定一个包含红色、白色和蓝色、共 n 个元素的数组 nums，原地对它们进行排序，使得相同颜色的元素相邻，并按照红色、白色、蓝色顺序排列。我们使用整数 0、1 和 2 分别表示红色、白色和蓝色。\n\n必须在不使用库内置的 sort 函数的情况下解决这个问题。`,
    examples: [
      { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' },
      { input: 'nums = [2,0,1]', output: '[0,1,2]' },
    ],
    solutions: [
      {
        approach: '三指针（荷兰国旗问题）',
        code: `function sortColors(nums: number[]): void {
  let p0 = 0          // 0 的右边界（下一个放 0 的位置）
  let p2 = nums.length - 1  // 2 的左边界（下一个放 2 的位置）
  let i = 0

  while (i <= p2) {
    if (nums[i] === 0) {
      // 将 0 交换到前面
      [nums[i], nums[p0]] = [nums[p0], nums[i]]
      p0++
      i++
    } else if (nums[i] === 2) {
      // 将 2 交换到后面
      [nums[i], nums[p2]] = [nums[p2], nums[i]]
      p2--
      // 注意：交换后 nums[i] 可能还是 2，不能 i++
    } else {
      // 1 留在中间
      i++
    }
  }
}`,
        explanation: '荷兰国旗问题：维护三个指针 p0（0 的右边界）、i（当前遍历位置）、p2（2 的左边界）。遇到 0 交换到前面，遇到 2 交换到后面，1 自动留在中间。一次遍历完成。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['这是经典的荷兰国旗问题', '三指针：p0 维护 0 的边界，p2 维护 2 的边界'],
    leetcodeUrl: 'https://leetcode.cn/problems/sort-colors/',
    visualization: {
      type: 'array',
      title: '三指针（荷兰国旗，以 [2,0,2,1,1,0] 为例）',
      initialData: [2, 0, 2, 1, 1, 0],
      steps: [
        { description: '初始：p0=0, i=0, p2=5。nums[0]=2，与 p2 交换', elements: [2, 0, 2, 1, 1, 0], highlights: [{ index: 0, color: 'primary' }], pointers: [{ name: 'p0', index: 0, color: 'blue' }, { name: 'i', index: 0, color: 'green' }, { name: 'p2', index: 5, color: 'red' }] },
        { description: '交换后：[0,0,2,1,1,2]，p2=4，nums[0]=0，与 p0 交换，p0++，i++', elements: [0, 0, 2, 1, 1, 2], highlights: [{ index: 0, color: 'success' }, { index: 5, color: 'danger' }], pointers: [{ name: 'p0', index: 1, color: 'blue' }, { name: 'i', index: 1, color: 'green' }, { name: 'p2', index: 4, color: 'red' }] },
        { description: 'i=1：nums[1]=0，与 p0 交换，p0++，i++', elements: [0, 0, 2, 1, 1, 2], highlights: [{ index: 0, color: 'success' }, { index: 1, color: 'success' }], pointers: [{ name: 'p0', index: 2, color: 'blue' }, { name: 'i', index: 2, color: 'green' }, { name: 'p2', index: 4, color: 'red' }] },
        { description: 'i=2：nums[2]=2，与 p2 交换', elements: [0, 0, 2, 1, 1, 2], highlights: [{ index: 2, color: 'primary' }], pointers: [{ name: 'p0', index: 2, color: 'blue' }, { name: 'i', index: 2, color: 'green' }, { name: 'p2', index: 4, color: 'red' }] },
        { description: '交换后：[0,0,1,1,2,2]，p2=3，nums[2]=1，i++', elements: [0, 0, 1, 1, 2, 2], highlights: [{ index: 2, color: 'default' }, { index: 3, color: 'default' }], pointers: [{ name: 'p0', index: 2, color: 'blue' }, { name: 'i', index: 3, color: 'green' }, { name: 'p2', index: 3, color: 'red' }] },
        { description: '完成！最终 [0,0,1,1,2,2]，所有颜色已有序排列', elements: [0, 0, 1, 1, 2, 2], highlights: [{ index: 0, color: 'success' }, { index: 1, color: 'success' }, { index: 2, color: 'success' }, { index: 3, color: 'success' }, { index: 4, color: 'success' }, { index: 5, color: 'success' }], pointers: [] },
      ],
    },
  },

  // ==================== 76. 最小覆盖子串 ====================
  {
    id: 'lc-076',
    leetcodeNumber: 76,
    title: 'Minimum Window Substring',
    titleCn: '最小覆盖子串',
    difficulty: 'hard',
    tags: ['String', 'Hash Table', 'Sliding Window'],
    description: `给你一个字符串 s、一个字符串 t。返回 s 中涵盖 t 所有字符的最小子串。如果 s 中不存在涵盖 t 所有字符的子串，则返回空字符串 ""。`,
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "a"', output: '"a"' },
      { input: 's = "a", t = "aa"', output: '""' },
    ],
    solutions: [
      {
        approach: '滑动窗口 + 哈希表',
        code: `function minWindow(s: string, t: string): string {
  const need = new Map<string, number>()
  for (const char of t) {
    need.set(char, (need.get(char) || 0) + 1)
  }

  const window = new Map<string, number>()
  let left = 0
  let right = 0
  let valid = 0  // 已满足条件的字符种类数
  let start = 0
  let minLen = Infinity

  while (right < s.length) {
    // 扩大窗口
    const c = s[right]
    right++

    if (need.has(c)) {
      window.set(c, (window.get(c) || 0) + 1)
      if (window.get(c) === need.get(c)) {
        valid++
      }
    }

    // 收缩窗口
    while (valid === need.size) {
      // 更新最小覆盖子串
      if (right - left < minLen) {
        start = left
        minLen = right - left
      }

      const d = s[left]
      left++

      if (need.has(d)) {
        if (window.get(d) === need.get(d)) {
          valid--
        }
        window.set(d, window.get(d)! - 1)
      }
    }
  }

  return minLen === Infinity ? '' : s.substring(start, start + minLen)
}`,
        explanation: '滑动窗口模板：1) 扩大窗口直到满足条件（valid === need.size）；2) 收缩窗口，更新最优解，直到不满足条件。重复。核心是合适时扩大窗口，满足条件时收缩窗口。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)，k 为字符集大小',
      },
    ],
    hints: ['滑动窗口的通用模板：扩大 → 满足条件 → 收缩 → 更新答案', 'valid 计数器记录已满足条件的字符种类数'],
    leetcodeUrl: 'https://leetcode.cn/problems/minimum-window-substring/',
  },

  // ==================== 78. 子集 ====================
  {
    id: 'lc-078',
    leetcodeNumber: 78,
    title: 'Subsets',
    titleCn: '子集',
    difficulty: 'medium',
    tags: ['Array', 'Backtracking', 'Bit Manipulation'],
    description: `给你一个整数数组 nums，数组中的元素互不相同。返回该数组所有可能的子集（幂集）。解集不能包含重复的子集。你可以按任意顺序返回解集。`,
    examples: [
      { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
      { input: 'nums = [0]', output: '[[],[0]]' },
    ],
    solutions: [
      {
        approach: '回溯',
        code: `function subsets(nums: number[]): number[][] {
  const result: number[][] = []

  function backtrack(start: number, path: number[]): void {
    result.push([...path])

    for (let i = start; i < nums.length; i++) {
      path.push(nums[i])
      backtrack(i + 1, path)
      path.pop()
    }
  }

  backtrack(0, [])
  return result
}`,
        explanation: '回溯法：从 start 开始，每次选择一个元素加入 path，递归进入下一层。每次递归都将当前 path 加入结果（包括空集）。',
        timeComplexity: 'O(n × 2ⁿ)',
        spaceComplexity: 'O(n)（递归栈）',
      },
      {
        approach: '迭代（二进制枚举）',
        code: `function subsets(nums: number[]): number[][] {
  const result: number[][] = []
  const n = nums.length

  // 枚举所有 2^n 种组合
  for (let mask = 0; mask < (1 << n); mask++) {
    const subset: number[] = []
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        subset.push(nums[i])
      }
    }
    result.push(subset)
  }

  return result
}`,
        explanation: '每个元素有选/不选两种状态，n 个元素共 2ⁿ 个子集。用二进制位 mask 的第 i 位表示是否选择 nums[i]。',
        timeComplexity: 'O(n × 2ⁿ)',
        spaceComplexity: 'O(1)（不计返回值）',
      },
    ],
    hints: ['每个元素有选/不选两种状态，共 2ⁿ 个子集', '回溯和二进制枚举都可以解决'],
    leetcodeUrl: 'https://leetcode.cn/problems/subsets/',
  },

  // ==================== 79. 单词搜索 ====================
  {
    id: 'lc-079',
    leetcodeNumber: 79,
    title: 'Word Search',
    titleCn: '单词搜索',
    difficulty: 'medium',
    tags: ['Array', 'Backtracking', 'DFS', 'Matrix'],
    description: `给定一个 m x n 二维字符网格 board 和一个字符串单词 word。如果 word 存在于网格中，返回 true；否则，返回 false。\n\n单词必须按照字母顺序，通过相邻的单元格内的字母构成，其中"相邻"单元格是那些水平相邻或垂直相邻的单元格。同一个单元格内的字母不允许被重复使用。`,
    examples: [
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' },
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"', output: 'true' },
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"', output: 'false' },
    ],
    solutions: [
      {
        approach: 'DFS + 回溯',
        code: `function exist(board: string[][], word: string): boolean {
  const m = board.length
  const n = board[0].length
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]]

  function dfs(i: number, j: number, k: number): boolean {
    // 匹配完成
    if (k === word.length) return true
    // 越界或不匹配
    if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] !== word[k]) return false

    // 标记已访问
    const temp = board[i][j]
    board[i][j] = '#'

    // 向四个方向搜索
    for (const [di, dj] of dirs) {
      if (dfs(i + di, j + dj, k + 1)) return true
    }

    // 恢复
    board[i][j] = temp
    return false
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (dfs(i, j, 0)) return true
    }
  }

  return false
}`,
        explanation: "从每个格子出发 DFS，向四个方向搜索下一个字符。使用原地标记（'#'）避免重复访问，回溯时恢复。",
        timeComplexity: 'O(m × n × 3ᴸ)，L 为单词长度',
        spaceComplexity: 'O(L)（递归栈）',
      },
    ],
    hints: ['DFS + 回溯是网格搜索的标准解法', '原地标记避免使用 visited 数组'],
    leetcodeUrl: 'https://leetcode.cn/problems/word-search/',
  },

  // ==================== 94. 二叉树的中序遍历 ====================
  {
    id: 'lc-094',
    leetcodeNumber: 94,
    title: 'Binary Tree Inorder Traversal',
    titleCn: '二叉树的中序遍历',
    difficulty: 'easy',
    tags: ['Binary Tree', 'Stack', 'DFS', 'Recursion'],
    description: `给定一个二叉树的根节点 root，返回它的中序遍历。`,
    examples: [
      { input: 'root = [1,null,2,3]', output: '[1,3,2]' },
      { input: 'root = []', output: '[]' },
      { input: 'root = [1]', output: '[1]' },
    ],
    solutions: [
      {
        approach: '递归',
        code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val
    this.left = left === undefined ? null : left
    this.right = right === undefined ? null : right
  }
}

function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = []

  function dfs(node: TreeNode | null): void {
    if (!node) return
    dfs(node.left)
    result.push(node.val)
    dfs(node.right)
  }

  dfs(root)
  return result
}`,
        explanation: '递归：左 → 根 → 右。代码简洁清晰，但递归深度可能过大导致栈溢出。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)（递归栈）',
      },
      {
        approach: '迭代（栈模拟）',
        code: `function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = []
  const stack: TreeNode[] = []
  let curr = root

  while (curr || stack.length > 0) {
    // 一直向左走到底
    while (curr) {
      stack.push(curr)
      curr = curr.left
    }
    // 弹出栈顶（当前最左节点）
    curr = stack.pop()!
    result.push(curr.val)
    // 转向右子树
    curr = curr.right
  }

  return result
}`,
        explanation: '用栈模拟递归过程：一直向左走并入栈，走到底后弹出栈顶访问，然后转向右子树。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['递归：左 → 根 → 右', '迭代：用栈模拟递归，先走到最左'],
    leetcodeUrl: 'https://leetcode.cn/problems/binary-tree-inorder-traversal/',
  },

  // ==================== 98. 验证二叉搜索树 ====================
  {
    id: 'lc-098',
    leetcodeNumber: 98,
    title: 'Validate Binary Search Tree',
    titleCn: '验证二叉搜索树',
    difficulty: 'medium',
    tags: ['Binary Tree', 'DFS', 'Recursion'],
    description: `给你一个二叉树的根节点 root，判断其是否是一个有效的二叉搜索树。\n\n有效二叉搜索树定义如下：\n- 节点的左子树只包含小于当前节点的数。\n- 节点的右子树只包含大于当前节点的数。\n- 所有左子树和右子树自身必须也是二叉搜索树。`,
    examples: [
      { input: 'root = [2,1,3]', output: 'true' },
      { input: 'root = [5,1,4,null,null,3,6]', output: 'false', explanation: '根节点的值是 5，但右子节点的值是 4' },
    ],
    solutions: [
      {
        approach: '递归（范围限制）',
        code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val
    this.left = left === undefined ? null : left
    this.right = right === undefined ? null : right
  }
}

function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, min: number, max: number): boolean {
    if (!node) return true
    if (node.val <= min || node.val >= max) return false
    return validate(node.left, min, node.val) && validate(node.right, node.val, max)
  }

  return validate(root, -Infinity, Infinity)
}`,
        explanation: '每个节点都有一个合法范围 (min, max)。左子树的范围变为 (min, node.val)，右子树的范围变为 (node.val, max)。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)（递归栈）',
      },
      {
        approach: '中序遍历（检查递增）',
        code: `function isValidBST(root: TreeNode | null): boolean {
  let prev = -Infinity

  function inorder(node: TreeNode | null): boolean {
    if (!node) return true
    if (!inorder(node.left)) return false
    if (node.val <= prev) return false
    prev = node.val
    return inorder(node.right)
  }

  return inorder(root)
}`,
        explanation: 'BST 的中序遍历结果一定是严格递增的。在中序遍历过程中检查当前值是否大于前一个值。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['BST 的中序遍历结果严格递增', '递归时传递合法范围 (min, max)'],
    leetcodeUrl: 'https://leetcode.cn/problems/validate-binary-search-tree/',
    visualization: {
      type: 'tree',
      title: '递归范围验证（以 [5,1,4,null,null,3,6] 为例）',
      steps: [
        { description: '检查根节点 5：范围 (-∞, ∞)，5 在范围内 ✓', treeNodes: [{ id: 0, value: 5, highlight: 'primary', left: 1, right: 2 }, { id: 1, value: 1, left: null, right: null }, { id: 2, value: 4, left: null, right: null }] },
        { description: '检查左子节点 1：范围 (-∞, 5)，1 在范围内 ✓', treeNodes: [{ id: 0, value: 5, highlight: 'default', left: 1, right: 2 }, { id: 1, value: 1, highlight: 'success', left: null, right: null }, { id: 2, value: 4, left: null, right: null }] },
        { description: '检查右子节点 4：范围 (5, ∞)，4 < 5 ✗ 不是有效 BST！', treeNodes: [{ id: 0, value: 5, highlight: 'default', left: 1, right: 2 }, { id: 1, value: 1, highlight: 'success', left: null, right: null }, { id: 2, value: 4, highlight: 'danger', left: null, right: null }] },
        { description: '结论：右子树节点 4 < 根节点 5，违反 BST 定义，返回 false', treeNodes: [{ id: 0, value: 5, highlight: 'warning', left: 1, right: 2 }, { id: 1, value: 1, highlight: 'success', left: null, right: null }, { id: 2, value: 4, highlight: 'danger', left: null, right: null }] },
      ],
    },
  },

  // ==================== 101. 对称二叉树 ====================
  {
    id: 'lc-101',
    leetcodeNumber: 101,
    title: 'Symmetric Tree',
    titleCn: '对称二叉树',
    difficulty: 'easy',
    tags: ['Binary Tree', 'DFS', 'BFS', 'Recursion'],
    description: `给你一个二叉树的根节点 root，检查它是否轴对称。`,
    examples: [
      { input: 'root = [1,2,2,3,4,4,3]', output: 'true' },
      { input: 'root = [1,2,2,null,3,null,3]', output: 'false' },
    ],
    solutions: [
      {
        approach: '递归（镜像比较）',
        code: `function isSymmetric(root: TreeNode | null): boolean {
  if (!root) return true

  function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {
    if (!left && !right) return true
    if (!left || !right) return false
    return left.val === right.val
      && isMirror(left.left, right.right)
      && isMirror(left.right, right.left)
  }

  return isMirror(root.left, root.right)
}`,
        explanation: '检查两棵子树是否互为镜像：值相等，且左子树的左子节点与右子树的右子节点镜像，左子树的右子节点与右子树的左子节点镜像。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)（递归栈）',
      },
      {
        approach: '迭代（队列）',
        code: `function isSymmetric(root: TreeNode | null): boolean {
  if (!root) return true

  const queue: (TreeNode | null)[] = [root.left, root.right]

  while (queue.length > 0) {
    const left = queue.shift()!
    const right = queue.shift()!

    if (!left && !right) continue
    if (!left || !right) return false
    if (left.val !== right.val) return false

    // 镜像入队
    queue.push(left.left, right.right)
    queue.push(left.right, right.left)
  }

  return true
}`,
        explanation: 'BFS 迭代版：每次取两个节点比较，然后按镜像顺序入队。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['转化为两棵子树是否互为镜像', '镜像比较：左左 vs 右右，左右 vs 右左'],
    leetcodeUrl: 'https://leetcode.cn/problems/symmetric-tree/',
  },

  // ==================== 102. 二叉树的层序遍历 ====================
  {
    id: 'lc-102',
    leetcodeNumber: 102,
    title: 'Binary Tree Level Order Traversal',
    titleCn: '二叉树的层序遍历',
    difficulty: 'medium',
    tags: ['Binary Tree', 'BFS', 'Queue'],
    description: `给你二叉树的根节点 root，返回其节点值的层序遍历。（即逐层地，从左到右访问所有节点）。`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    solutions: [
      {
        approach: 'BFS（队列）',
        code: `function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return []

  const result: number[][] = []
  const queue: TreeNode[] = [root]

  while (queue.length > 0) {
    const levelSize = queue.length
    const level: number[] = []

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!
      level.push(node.val)
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }

    result.push(level)
  }

  return result
}`,
        explanation: 'BFS 标准模板：使用队列逐层处理。每层的节点数 = 当前队列长度，一次处理完一层再处理下一层。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['BFS 是层序遍历的标准解法', '每层节点数 = 当前队列长度'],
    leetcodeUrl: 'https://leetcode.cn/problems/binary-tree-level-order-traversal/',
  },

  // ==================== 121. 买卖股票的最佳时机 ====================
  {
    id: 'lc-121',
    leetcodeNumber: 121,
    title: 'Best Time to Buy and Sell Stock',
    titleCn: '买卖股票的最佳时机',
    difficulty: 'easy',
    tags: ['Array', 'Dynamic Programming'],
    description: `给定一个数组 prices，它的第 i 个元素 prices[i] 表示一支给定股票第 i 天的价格。\n\n你只能选择某一天买入这只股票，并选择在未来的某一个不同的日子卖出该股票。设计一个算法来计算你所能获取的最大利润。\n\n返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 0。`,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: '在第 2 天（价格=1）买入，第 5 天（价格=6）卖出，利润=5' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: '价格持续下跌，不交易' },
    ],
    solutions: [
      {
        approach: '一次遍历（贪心）',
        code: `function maxProfit(prices: number[]): number {
  let minPrice = Infinity
  let maxProfit = 0

  for (const price of prices) {
    // 更新最低买入价
    if (price < minPrice) {
      minPrice = price
    } else {
      // 计算当前卖出的利润
      maxProfit = Math.max(maxProfit, price - minPrice)
    }
  }

  return maxProfit
}`,
        explanation: '遍历价格数组，维护历史最低价格 minPrice。对于每一天，计算如果当天卖出的利润 = price - minPrice，更新最大利润。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ],
    hints: ['只能买卖一次，所以只需要找最低买入价和最高卖出价', '卖出必须在买入之后 → 遍历时维护历史最低价'],
    leetcodeUrl: 'https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/',
  },

  // ==================== 141. 环形链表 ====================
  {
    id: 'lc-141',
    leetcodeNumber: 141,
    title: 'Linked List Cycle',
    titleCn: '环形链表',
    difficulty: 'easy',
    tags: ['Linked List', 'Two Pointers', 'Hash Table'],
    description: `给你一个链表的头节点 head，判断链表中是否有环。\n\n如果链表中有某个节点，可以通过连续跟踪 next 指针再次到达，则链表中存在环。`,
    examples: [
      { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: '链表中有一个环，其尾部连接到第二个节点' },
      { input: 'head = [1,2], pos = 0', output: 'true' },
      { input: 'head = [1], pos = -1', output: 'false' },
    ],
    solutions: [
      {
        approach: '快慢指针（Floyd 判圈算法）',
        code: `function hasCycle(head: ListNode | null): boolean {
  if (!head || !head.next) return false

  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next
    if (slow === fast) return true
  }

  return false
}`,
        explanation: '快指针每次走两步，慢指针每次走一步。如果有环，快慢指针最终会相遇（类似操场跑步套圈）。如果 fast 走到 null，说明无环。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '哈希表',
        code: `function hasCycle(head: ListNode | null): boolean {
  const visited = new Set<ListNode>()
  let curr = head

  while (curr) {
    if (visited.has(curr)) return true
    visited.add(curr)
    curr = curr.next
  }

  return false
}`,
        explanation: '遍历链表，用 Set 记录已访问节点。如果遇到重复节点，说明有环。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['快慢指针是 O(1) 空间的最优解', '有环的充要条件：快慢指针相遇'],
    leetcodeUrl: 'https://leetcode.cn/problems/linked-list-cycle/',
  },

  // ==================== 146. LRU 缓存 ====================
  {
    id: 'lc-146',
    leetcodeNumber: 146,
    title: 'LRU Cache',
    titleCn: 'LRU 缓存',
    difficulty: 'medium',
    tags: ['Hash Table', 'Linked List', 'Design'],
    description: `请你设计并实现一个满足 LRU（最近最少使用）缓存约束的数据结构。\n\n实现 LRUCache 类：\n- LRUCache(capacity) 以正整数作为容量 capacity 初始化 LRU 缓存\n- get(key) 如果关键字 key 存在于缓存中，则返回关键字的值，否则返回 -1\n- put(key, value) 如果关键字 key 已经存在，则变更其值；如果不存在，则向缓存中插入该组。如果插入操作导致关键字数量超过 capacity，则应该逐出最久未使用的关键字\n\n函数 get 和 put 必须以 O(1) 的平均时间复杂度运行。`,
    examples: [
      { input: 'LRUCache lRUCache = new LRUCache(2); lRUCache.put(1, 1); lRUCache.put(2, 2); lRUCache.get(1); lRUCache.put(3, 3); lRUCache.get(2); lRUCache.put(4, 4); lRUCache.get(1); lRUCache.get(3); lRUCache.get(4);', output: '[null, null, null, 1, null, -1, null, -1, 3, 4]' },
    ],
    solutions: [
      {
        approach: '哈希表 + 双向链表',
        code: `class DLinkedNode {
  key: number
  value: number
  prev: DLinkedNode | null = null
  next: DLinkedNode | null = null
  constructor(key: number, value: number) {
    this.key = key
    this.value = value
  }
}

class LRUCache {
  private capacity: number
  private cache: Map<number, DLinkedNode>
  private head: DLinkedNode  // 哨兵头
  private tail: DLinkedNode  // 哨兵尾

  constructor(capacity: number) {
    this.capacity = capacity
    this.cache = new Map()
    this.head = new DLinkedNode(0, 0)
    this.tail = new DLinkedNode(0, 0)
    this.head.next = this.tail
    this.tail.prev = this.head
  }

  get(key: number): number {
    const node = this.cache.get(key)
    if (!node) return -1
    // 移到链表头部（最近使用）
    this.moveToHead(node)
    return node.value
  }

  put(key: number, value: number): void {
    const node = this.cache.get(key)
    if (node) {
      node.value = value
      this.moveToHead(node)
    } else {
      const newNode = new DLinkedNode(key, value)
      this.cache.set(key, newNode)
      this.addToHead(newNode)
      if (this.cache.size > this.capacity) {
        // 移除链表尾部（最久未使用）
        const removed = this.removeTail()
        this.cache.delete(removed.key)
      }
    }
  }

  private addToHead(node: DLinkedNode): void {
    node.prev = this.head
    node.next = this.head.next
    this.head.next!.prev = node
    this.head.next = node
  }

  private removeNode(node: DLinkedNode): void {
    node.prev!.next = node.next
    node.next!.prev = node.prev
  }

  private moveToHead(node: DLinkedNode): void {
    this.removeNode(node)
    this.addToHead(node)
  }

  private removeTail(): DLinkedNode {
    const node = this.tail.prev!
    this.removeNode(node)
    return node
  }
}`,
        explanation: '哈希表保证 O(1) 查找，双向链表保证 O(1) 插入和删除。链表头部表示最近使用，尾部表示最久未使用。每次访问时将节点移到头部，容量满时删除尾部节点。',
        timeComplexity: 'O(1)（get 和 put）',
        spaceComplexity: 'O(capacity)',
      },
    ],
    hints: ['哈希表 + 双向链表是 O(1) 的关键', '哨兵头尾节点简化边界处理'],
    leetcodeUrl: 'https://leetcode.cn/problems/lru-cache/',
  },

  // ==================== 200. 岛屿数量 ====================
  {
    id: 'lc-200',
    leetcodeNumber: 200,
    title: 'Number of Islands',
    titleCn: '岛屿数量',
    difficulty: 'medium',
    tags: ['Array', 'DFS', 'BFS', 'Union Find', 'Matrix'],
    description: `给你一个由 '1'（陆地）和 '0'（水）组成的的二维网格，请你计算网格中岛屿的数量。\n\n岛屿总是被水包围，并且每座岛屿只能由水平方向和/或竖直方向上相邻的陆地连接形成。\n\n此外，你可以假设该网格的四条边均被水包围。`,
    examples: [
      { input: `grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]`, output: '1' },
      { input: `grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]`, output: '3' },
    ],
    solutions: [
      {
        approach: 'DFS（沉岛法）',
        code: `function numIslands(grid: string[][]): number {
  const m = grid.length
  const n = grid[0].length
  let count = 0

  function dfs(i: number, j: number): void {
    if (i < 0 || i >= m || j < 0 || j >= n || grid[i][j] === '0') return

    // 将当前陆地沉没（标记为已访问）
    grid[i][j] = '0'

    dfs(i + 1, j)
    dfs(i - 1, j)
    dfs(i, j + 1)
    dfs(i, j - 1)
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === '1') {
        count++
        dfs(i, j)  // 沉没整座岛
      }
    }
  }

  return count
}`,
        explanation: "遍历网格，每遇到一块陆地就 DFS 将整座岛沉没（标记为 '0'），岛屿计数 +1。这种方法避免了 visited 数组的额外空间。",
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(m × n)（递归栈最坏情况）',
      },
      {
        approach: 'BFS',
        code: `function numIslands(grid: string[][]): number {
  const m = grid.length
  const n = grid[0].length
  let count = 0
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]]

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === '1') {
        count++
        const queue: [number, number][] = [[i, j]]
        grid[i][j] = '0'

        while (queue.length > 0) {
          const [r, c] = queue.shift()!
          for (const [dr, dc] of dirs) {
            const nr = r + dr
            const nc = c + dc
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === '1') {
              grid[nr][nc] = '0'
              queue.push([nr, nc])
            }
          }
        }
      }
    }
  }

  return count
}`,
        explanation: "BFS 版本：遇到陆地后，用队列进行广度优先搜索，将整座岛的所有陆地标记为 '0'。",
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(min(m, n))',
      },
    ],
    hints: ['沉岛法：遍历到陆地后 DFS/BFS 将整座岛标记为已访问', '可以不使用 visited 数组，直接修改原数组'],
    leetcodeUrl: 'https://leetcode.cn/problems/number-of-islands/',
    visualization: {
      type: 'grid',
      title: 'DFS 沉岛法',
      steps: [
        {
          description: '遍历到 (0,0)="1"，发现岛屿 #1，DFS 沉没整座岛',
          grid: {
            cells: [['1', '1', '1', '1', '0'], ['1', '1', '0', '1', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '0', '0', '0']],
            highlights: [{ row: 0, col: 0, color: 'primary' }, { row: 0, col: 1, color: 'success' }, { row: 0, col: 2, color: 'success' }, { row: 0, col: 3, color: 'success' }, { row: 1, col: 0, color: 'success' }, { row: 1, col: 1, color: 'success' }, { row: 1, col: 3, color: 'success' }, { row: 2, col: 0, color: 'success' }, { row: 2, col: 1, color: 'success' }],
          },
        },
        {
          description: '岛屿 #1 已沉没（标记为 0），继续遍历发现岛屿 #2',
          grid: {
            cells: [['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0']],
            highlights: [],
          },
        },
        {
          description: '遍历到 (1,4)="1"，发现岛屿 #2，DFS 沉没',
          grid: {
            cells: [['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '1'], ['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0']],
            highlights: [{ row: 1, col: 4, color: 'primary' }],
          },
        },
        {
          description: '最终：岛屿数量 = 1（仅 1 座完整岛屿）',
          grid: {
            cells: [['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0'], ['0', '0', '0', '0', '0']],
            highlights: [],
          },
        },
      ],
    },
  },

  // ==================== 206. 反转链表 ====================
  {
    id: 'lc-206',
    leetcodeNumber: 206,
    title: 'Reverse Linked List',
    titleCn: '反转链表',
    difficulty: 'easy',
    tags: ['Linked List', 'Recursion'],
    description: `给你单链表的头节点 head，请你反转链表，并返回反转后的链表。`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
      { input: 'head = []', output: '[]' },
    ],
    solutions: [
      {
        approach: '迭代（三指针）',
        code: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let curr: ListNode | null = head

  while (curr) {
    const next = curr.next  // 保存下一个节点
    curr.next = prev         // 反转指针
    prev = curr              // prev 前进
    curr = next              // curr 前进
  }

  return prev
}`,
        explanation: '三指针：prev（前驱）、curr（当前）、next（后继）。每次将 curr.next 指向 prev，然后三个指针同时前进。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      {
        approach: '递归',
        code: `function reverseList(head: ListNode | null): ListNode | null {
  if (!head || !head.next) return head

  // 递归反转后面的链表
  const newHead = reverseList(head.next)

  // 将当前节点接到后面
  head.next.next = head
  head.next = null

  return newHead
}`,
        explanation: '递归到最后一个节点作为新头。回溯时，将当前节点的 next 的 next 指向自己（反转），然后断开自己的 next。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)（递归栈）',
      },
    ],
    hints: ['这是链表操作的基础题，必须熟练掌握', '迭代和递归两种写法都要会'],
    leetcodeUrl: 'https://leetcode.cn/problems/reverse-linked-list/',
    visualization: {
      type: 'linked-list',
      title: '迭代三指针（以 [1,2,3,4,5] 为例）',
      steps: [
        { description: '初始：prev=null, curr=1。保存 next=2', linkedListNodes: [{ value: 1, highlight: 'primary' }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }], pointers: [{ name: 'curr', index: 0, color: 'blue' }] },
        { description: 'curr.next=prev（1→null），prev=1, curr=2', linkedListNodes: [{ value: 1, highlight: 'success' }, { value: 2, highlight: 'primary' }, { value: 3 }, { value: 4 }, { value: 5 }], pointers: [{ name: 'prev', index: 0, color: 'orange' }, { name: 'curr', index: 1, color: 'blue' }] },
        { description: 'curr.next=prev（2→1），prev=2, curr=3', linkedListNodes: [{ value: 1, highlight: 'success' }, { value: 2, highlight: 'success' }, { value: 3, highlight: 'primary' }, { value: 4 }, { value: 5 }], pointers: [{ name: 'prev', index: 1, color: 'orange' }, { name: 'curr', index: 2, color: 'blue' }] },
        { description: 'curr.next=prev（3→2），prev=3, curr=4', linkedListNodes: [{ value: 1, highlight: 'success' }, { value: 2, highlight: 'success' }, { value: 3, highlight: 'success' }, { value: 4, highlight: 'primary' }, { value: 5 }], pointers: [{ name: 'prev', index: 2, color: 'orange' }, { name: 'curr', index: 3, color: 'blue' }] },
        { description: 'curr=null 退出循环，返回 prev=5 → 反转完成！', linkedListNodes: [{ value: 5, highlight: 'success' }, { value: 4, highlight: 'success' }, { value: 3, highlight: 'success' }, { value: 2, highlight: 'success' }, { value: 1, highlight: 'success' }], pointers: [{ name: 'head', index: 0, color: 'green' }] },
      ],
    },
  },

  // ==================== 215. 数组中的第K个最大元素 ====================
  {
    id: 'lc-215',
    leetcodeNumber: 215,
    title: 'Kth Largest Element in an Array',
    titleCn: '数组中的第K个最大元素',
    difficulty: 'medium',
    tags: ['Array', 'Heap', 'Divide and Conquer', 'Sorting'],
    description: `给定整数数组 nums 和整数 k，请返回数组中第 k 个最大的元素。\n\n请注意，你需要找的是数组排序后的第 k 个最大的元素，而不是第 k 个不同的元素。\n\n你必须设计并实现时间复杂度为 O(n) 的算法解决此问题。`,
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
      { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' },
    ],
    solutions: [
      {
        approach: '快速选择（Quick Select）',
        code: `function findKthLargest(nums: number[], k: number): number {
  // 第 k 大 = 第 n-k 小（索引）
  const target = nums.length - k

  function quickSelect(left: number, right: number): number {
    const pivot = nums[right]
    let p = left

    for (let i = left; i < right; i++) {
      if (nums[i] <= pivot) {
        [nums[i], nums[p]] = [nums[p], nums[i]]
        p++
      }
    }
    [nums[p], nums[right]] = [nums[right], nums[p]]

    if (p === target) return nums[p]
    if (p < target) return quickSelect(p + 1, right)
    return quickSelect(left, p - 1)
  }

  return quickSelect(0, nums.length - 1)
}`,
        explanation: '快速选择是快速排序的变种：每次分区后，判断 pivot 的位置与目标位置的关系，只递归需要的那一半。期望时间复杂度 O(n)。',
        timeComplexity: 'O(n) 期望，O(n²) 最坏',
        spaceComplexity: 'O(log n)（递归栈）',
      },
      {
        approach: '小顶堆',
        code: `function findKthLargest(nums: number[], k: number): number {
  // 维护大小为 k 的小顶堆
  const minHeap = new MinPriorityQueue<number>()

  for (const num of nums) {
    minHeap.enqueue(num)
    if (minHeap.size() > k) {
      minHeap.dequeue()
    }
  }

  return minHeap.front()!.element
}`,
        explanation: '维护大小为 k 的小顶堆，堆顶就是第 k 大的元素。遍历数组，元素入堆，超出 k 个时弹出堆顶（最小值）。最终堆顶就是答案。',
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
      },
    ],
    hints: ['快速选择是 O(n) 期望时间的最优解', '堆排序（大小为 k 的小顶堆）是 O(n log k) 的更稳定解法'],
    leetcodeUrl: 'https://leetcode.cn/problems/kth-largest-element-in-an-array/',
  },

  // ==================== 236. 二叉树的最近公共祖先 ====================
  {
    id: 'lc-236',
    leetcodeNumber: 236,
    title: 'Lowest Common Ancestor of a Binary Tree',
    titleCn: '二叉树的最近公共祖先',
    difficulty: 'medium',
    tags: ['Binary Tree', 'DFS', 'Recursion'],
    description: `给定一个二叉树，找到该树中两个指定节点的最近公共祖先。\n\n最近公共祖先的定义为：对于有根树 T 的两个节点 p、q，最近公共祖先表示为一个节点 x，满足 x 是 p、q 的祖先且 x 的深度尽可能大（一个节点也可以是它自己的祖先）。`,
    examples: [
      { input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1', output: '3' },
      { input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4', output: '5' },
      { input: 'root = [1,2], p = 1, q = 2', output: '1' },
    ],
    solutions: [
      {
        approach: '递归（后序遍历）',
        code: `function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
  if (!root || root === p || root === q) return root

  const left = lowestCommonAncestor(root.left, p, q)
  const right = lowestCommonAncestor(root.right, p, q)

  // 左右子树各找到一个 → 当前节点就是 LCA
  if (left && right) return root

  // 只在一边找到 → 返回找到的那个
  return left || right
}`,
        explanation: '后序遍历，自底向上查找。如果当前节点是 p 或 q，直接返回。如果左右子树各返回一个非空值，说明当前节点就是 LCA。如果只有一边非空，返回那一边的结果。',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)（递归栈）',
      },
    ],
    hints: ['后序遍历，自底向上', '左右子树各找到一个 → 当前节点是 LCA'],
    leetcodeUrl: 'https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/',
  },

  // ==================== 300. 最长递增子序列 ====================
  {
    id: 'lc-300',
    leetcodeNumber: 300,
    title: 'Longest Increasing Subsequence',
    titleCn: '最长递增子序列',
    difficulty: 'medium',
    tags: ['Array', 'Dynamic Programming', 'Binary Search'],
    description: `给你一个整数数组 nums，找到其中最长严格递增子序列的长度。\n\n子序列是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，[3,6,2,7] 是数组 [0,3,1,6,2,2,7] 的子序列。`,
    examples: [
      { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: '最长递增子序列是 [2,3,7,101]，因此长度为 4' },
      { input: 'nums = [0,1,0,3,2,3]', output: '4' },
      { input: 'nums = [7,7,7,7,7,7,7]', output: '1' },
    ],
    solutions: [
      {
        approach: '动态规划',
        code: `function lengthOfLIS(nums: number[]): number {
  // dp[i]: 以 nums[i] 结尾的最长递增子序列长度
  const dp: number[] = Array(nums.length).fill(1)
  let maxLen = 1

  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1)
      }
    }
    maxLen = Math.max(maxLen, dp[i])
  }

  return maxLen
}`,
        explanation: 'dp[i] = max(dp[j] + 1) for all j < i and nums[j] < nums[i]。遍历所有 i 之前的元素，找到能接在后面的最长子序列。',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      {
        approach: '贪心 + 二分查找',
        code: `function lengthOfLIS(nums: number[]): number {
  // tails[i]: 长度为 i+1 的递增子序列的最小末尾元素
  const tails: number[] = []

  for (const num of nums) {
    let left = 0
    let right = tails.length

    // 二分查找第一个 >= num 的位置
    while (left < right) {
      const mid = (left + right) >> 1
      if (tails[mid] < num) {
        left = mid + 1
      } else {
        right = mid
      }
    }

    if (left === tails.length) {
      tails.push(num)  // 扩展最长子序列
    } else {
      tails[left] = num  // 更新更小的末尾元素
    }
  }

  return tails.length
}`,
        explanation: '贪心：维护 tails 数组，tails[i] 表示长度为 i+1 的递增子序列的最小末尾元素。遍历时用二分查找决定是扩展 tails 还是更新已有位置。',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
      },
    ],
    hints: ['O(n²) 的 DP 是基础解法', 'O(n log n) 的贪心+二分是进阶解法，面试常考'],
    leetcodeUrl: 'https://leetcode.cn/problems/longest-increasing-subsequence/',
  },
]

/** 根据 ID 获取题目 */
export function getLeetCodeProblemById(id: string): LeetCodeProblem | undefined {
  return leetcodeProblems.find((p) => p.id === id)
}

/** 所有算法标签 */
export const allLeetCodeTags = Array.from(
  new Set(leetcodeProblems.flatMap((p) => p.tags))
).sort()