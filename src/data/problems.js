
// src/data/problems.js
// 100 placement-focused DSA problems (10 per topic) with C++, Java, Python solutions.

export const LANGUAGES = [
  { key: 'cpp', label: 'C++' },
  { key: 'java', label: 'Java' },
  { key: 'python', label: 'Python' },
];

export const PROBLEMS = [
  // ═════════════════════════ ARRAYS (10) ═════════════════════════
  {
    id: 'a1', topic: 'arrays', title: 'Maximum Subarray (Kadane)', difficulty: 'Medium',
    description: 'Find the contiguous subarray with the largest sum and return that sum.',
    approach: 'At each element either extend the current subarray or start fresh. Track the best sum seen.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int maxSubArray(vector<int>& a) {
    int cur = a[0], best = a[0];
    for (int i = 1; i < a.size(); i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}`,
      java: `public int maxSubArray(int[] a) {
    int cur = a[0], best = a[0];
    for (int i = 1; i < a.length; i++) {
        cur = Math.max(a[i], cur + a[i]);
        best = Math.max(best, cur);
    }
    return best;
}`,
      python: `def max_sub_array(a):
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    },
  },
  {
    id: 'a2', topic: 'arrays', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy',
    description: 'prices[i] is the price on day i. Buy once and sell later to get max profit.',
    approach: 'Keep the minimum price so far. Profit today = price - minSoFar. Track the maximum profit.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, profit = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        profit = max(profit, p - minPrice);
    }
    return profit;
}`,
      java: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, profit = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);
        profit = Math.max(profit, p - minPrice);
    }
    return profit;
}`,
      python: `def max_profit(prices):
    min_price, profit = float('inf'), 0
    for p in prices:
        min_price = min(min_price, p)
        profit = max(profit, p - min_price)
    return profit`,
    },
  },
  {
    id: 'a3', topic: 'arrays', title: 'Move Zeroes', difficulty: 'Easy',
    description: 'Move all zeroes to the end while keeping the relative order of non-zero elements.',
    approach: 'Use a write pointer. Copy every non-zero to the front; fill remaining slots with zeroes.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `void moveZeroes(vector<int>& nums) {
    int write = 0;
    for (int x : nums)
        if (x != 0) nums[write++] = x;
    while (write < nums.size()) nums[write++] = 0;
}`,
      java: `public void moveZeroes(int[] nums) {
    int write = 0;
    for (int x : nums)
        if (x != 0) nums[write++] = x;
    while (write < nums.length) nums[write++] = 0;
}`,
      python: `def move_zeroes(nums):
    write = 0
    for x in nums:
        if x != 0:
            nums[write] = x
            write += 1
    while write < len(nums):
        nums[write] = 0
        write += 1`,
    },
  },
  {
    id: 'a4', topic: 'arrays', title: 'Rotate Array by K', difficulty: 'Medium',
    description: 'Rotate an array to the right by k steps, in-place.',
    approach: 'Reverse the whole array, then reverse first k, then reverse remaining n-k. O(1) extra space.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
      java: `public void rotate(int[] nums, int k) {
    int n = nums.length;
    k %= n;
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}
private void reverse(int[] a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}`,
      python: `def rotate(nums, k):
    n = len(nums)
    k %= n
    nums.reverse()
    nums[:k] = reversed(nums[:k])
    nums[k:] = reversed(nums[k:])`,
    },
  },
  {
    id: 'a5', topic: 'arrays', title: 'Product of Array Except Self', difficulty: 'Medium',
    description: 'Return res[i] = product of all elements except nums[i], without using division.',
    approach: 'Two passes: store prefix product in res, then multiply by running suffix from right.',
    time: 'O(n)', space: 'O(1) extra',
    solutions: {
      cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
    return res;
}`,
      java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int prefix = 1;
    for (int i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
    return res;
}`,
      python: `def product_except_self(nums):
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res`,
    },
  },
  {
    id: 'a6', topic: 'arrays', title: 'Container With Most Water', difficulty: 'Medium',
    description: 'Pick two lines that form a container holding maximum water.',
    approach: 'Two pointers at both ends. Area = min(h[l], h[r]) * (r - l). Move the shorter side inward.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int maxArea(vector<int>& h) {
    int l = 0, r = h.size() - 1, best = 0;
    while (l < r) {
        best = max(best, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
      java: `public int maxArea(int[] h) {
    int l = 0, r = h.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
      python: `def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, min(h[l], h[r]) * (r - l))
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best`,
    },
  },
  {
    id: 'a7', topic: 'arrays', title: '3Sum', difficulty: 'Medium',
    description: 'Find all unique triplets that sum to zero.',
    approach: 'Sort. Fix one element, use two pointers on the rest. Skip duplicates.',
    time: 'O(n²)', space: 'O(1) extra',
    solutions: {
      cpp: `vector<vector<int>> threeSum(vector<int>& a) {
    sort(a.begin(), a.end());
    vector<vector<int>> res;
    int n = a.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = a[i] + a[l] + a[r];
            if (s == 0) {
                res.push_back({a[i], a[l], a[r]});
                while (l < r && a[l] == a[l + 1]) l++;
                while (l < r && a[r] == a[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++;
            else r--;
        }
    }
    return res;
}`,
      java: `public List<List<Integer>> threeSum(int[] a) {
    Arrays.sort(a);
    List<List<Integer>> res = new ArrayList<>();
    int n = a.length;
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = a[i] + a[l] + a[r];
            if (s == 0) {
                res.add(Arrays.asList(a[i], a[l], a[r]));
                while (l < r && a[l] == a[l + 1]) l++;
                while (l < r && a[r] == a[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++;
            else r--;
        }
    }
    return res;
}`,
      python: `def three_sum(a):
    a.sort()
    n, res = len(a), []
    for i in range(n - 2):
        if i > 0 and a[i] == a[i - 1]: continue
        l, r = i + 1, n - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                res.append([a[i], a[l], a[r]])
                while l < r and a[l] == a[l + 1]: l += 1
                while l < r and a[r] == a[r - 1]: r -= 1
                l += 1; r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
    },
  },
  {
    id: 'a8', topic: 'arrays', title: 'Majority Element (Boyer-Moore)', difficulty: 'Easy',
    description: 'Find the element that appears more than n/2 times.',
    approach: 'Boyer-Moore Voting: candidate + counter. Same → +1, different → -1. When counter hits 0, switch candidate.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int majorityElement(vector<int>& a) {
    int cand = a[0], count = 0;
    for (int x : a) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
      java: `public int majorityElement(int[] a) {
    int cand = a[0], count = 0;
    for (int x : a) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
      python: `def majority_element(a):
    cand, count = a[0], 0
    for x in a:
        if count == 0: cand = x
        count += 1 if x == cand else -1
    return cand`,
    },
  },
  {
    id: 'a9', topic: 'arrays', title: 'Missing Number', difficulty: 'Easy',
    description: 'Array contains n distinct numbers in [0, n]. Find the missing one.',
    approach: 'XOR every index and every element. Each value appears twice except the missing one.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int missingNumber(vector<int>& a) {
    int x = a.size();
    for (int i = 0; i < a.size(); i++) x ^= i ^ a[i];
    return x;
}`,
      java: `public int missingNumber(int[] a) {
    int x = a.length;
    for (int i = 0; i < a.length; i++) x ^= i ^ a[i];
    return x;
}`,
      python: `def missing_number(a):
    x = len(a)
    for i, v in enumerate(a):
        x ^= i ^ v
    return x`,
    },
  },
  {
    id: 'a10', topic: 'arrays', title: 'Merge Intervals', difficulty: 'Medium',
    description: 'Merge all overlapping intervals.',
    approach: 'Sort by start. Extend the current interval or start a new one.',
    time: 'O(n log n)', space: 'O(n)',
    solutions: {
      cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res;
    for (auto& cur : intervals) {
        if (!res.empty() && cur[0] <= res.back()[1])
            res.back()[1] = max(res.back()[1], cur[1]);
        else res.push_back(cur);
    }
    return res;
}`,
      java: `public int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> res = new ArrayList<>();
    for (int[] cur : intervals) {
        if (!res.isEmpty() && cur[0] <= res.get(res.size() - 1)[1])
            res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
        else res.add(cur);
    }
    return res.toArray(new int[res.size()][]);
}`,
      python: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    res = []
    for cur in intervals:
        if res and cur[0] <= res[-1][1]:
            res[-1][1] = max(res[-1][1], cur[1])
        else:
            res.append(cur)
    return res`,
    },
  },

  // ═════════════════════════ HASHING (10) ═════════════════════════
  {
    id: 'h1', topic: 'hashing', title: 'Two Sum', difficulty: 'Easy',
    description: 'Return indices of two numbers that add up to target.',
    approach: 'Store each number’s index in a hash map. Check if (target - x) was already seen.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int,int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
      python: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []`,
    },
  },
  {
    id: 'h2', topic: 'hashing', title: 'Contains Duplicate', difficulty: 'Easy',
    description: 'Return true if any value appears at least twice.',
    approach: 'Insert each element into a hash set. If already present, duplicate found.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `bool containsDuplicate(vector<int>& a) {
    unordered_set<int> seen;
    for (int x : a) {
        if (seen.count(x)) return true;
        seen.insert(x);
    }
    return false;
}`,
      java: `public boolean containsDuplicate(int[] a) {
    Set<Integer> seen = new HashSet<>();
    for (int x : a) if (!seen.add(x)) return true;
    return false;
}`,
      python: `def contains_duplicate(a):
    return len(set(a)) != len(a)`,
    },
  },
  {
    id: 'h3', topic: 'hashing', title: 'Valid Anagram', difficulty: 'Easy',
    description: 'Check whether two strings are anagrams.',
    approach: 'Count characters of the first, decrement for the second. All counts must be zero.',
    time: 'O(n)', space: 'O(k)',
    solutions: {
      cpp: `bool isAnagram(string a, string b) {
    if (a.size() != b.size()) return false;
    unordered_map<char,int> f;
    for (char c : a) f[c]++;
    for (char c : b) if (--f[c] < 0) return false;
    return true;
}`,
      java: `public boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;
    Map<Character, Integer> f = new HashMap<>();
    for (char c : a.toCharArray()) f.merge(c, 1, Integer::sum);
    for (char c : b.toCharArray()) {
        if (!f.containsKey(c) || f.get(c) == 0) return false;
        f.put(c, f.get(c) - 1);
    }
    return true;
}`,
      python: `from collections import Counter
def is_anagram(a, b):
    return Counter(a) == Counter(b)`,
    },
  },
  {
    id: 'h4', topic: 'hashing', title: 'Group Anagrams', difficulty: 'Medium',
    description: 'Group an array of strings into anagram groups.',
    approach: 'For each string, sort its characters to make a key. Group by key in a hash map.',
    time: 'O(n · k log k)', space: 'O(n · k)',
    solutions: {
      cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (auto& s : strs) {
        string key = s;
        sort(key.begin(), key.end());
        mp[key].push_back(s);
    }
    vector<vector<string>> res;
    for (auto& [k, v] : mp) res.push_back(v);
    return res;
}`,
      java: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> mp = new HashMap<>();
    for (String s : strs) {
        char[] c = s.toCharArray();
        Arrays.sort(c);
        String key = new String(c);
        mp.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(mp.values());
}`,
      python: `from collections import defaultdict
def group_anagrams(strs):
    mp = defaultdict(list)
    for s in strs:
        mp[tuple(sorted(s))].append(s)
    return list(mp.values())`,
    },
  },
  {
    id: 'h5', topic: 'hashing', title: 'Longest Consecutive Sequence', difficulty: 'Medium',
    description: 'Find the length of the longest consecutive elements sequence.',
    approach: 'Put all numbers in a set. Only start counting from x where x-1 not present. Expand upward.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `int longestConsecutive(vector<int>& a) {
    unordered_set<int> s(a.begin(), a.end());
    int best = 0;
    for (int x : s) {
        if (s.count(x - 1)) continue;
        int y = x;
        while (s.count(y)) y++;
        best = max(best, y - x);
    }
    return best;
}`,
      java: `public int longestConsecutive(int[] a) {
    Set<Integer> s = new HashSet<>();
    for (int x : a) s.add(x);
    int best = 0;
    for (int x : s) {
        if (s.contains(x - 1)) continue;
        int y = x;
        while (s.contains(y)) y++;
        best = Math.max(best, y - x);
    }
    return best;
}`,
      python: `def longest_consecutive(a):
    s = set(a)
    best = 0
    for x in s:
        if x - 1 in s: continue
        y = x
        while y in s: y += 1
        best = max(best, y - x)
    return best`,
    },
  },
  {
    id: 'h6', topic: 'hashing', title: 'Subarray Sum Equals K', difficulty: 'Medium',
    description: 'Count subarrays whose sum equals k.',
    approach: 'Prefix sums + hash map. For each prefix P, count occurrences of P - k.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `int subarraySum(vector<int>& a, int k) {
    unordered_map<int,int> mp{{0, 1}};
    int sum = 0, count = 0;
    for (int x : a) {
        sum += x;
        count += mp[sum - k];
        mp[sum]++;
    }
    return count;
}`,
      java: `public int subarraySum(int[] a, int k) {
    Map<Integer, Integer> mp = new HashMap<>();
    mp.put(0, 1);
    int sum = 0, count = 0;
    for (int x : a) {
        sum += x;
        count += mp.getOrDefault(sum - k, 0);
        mp.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
      python: `from collections import defaultdict
def subarray_sum(a, k):
    mp = defaultdict(int); mp[0] = 1
    s = count = 0
    for x in a:
        s += x
        count += mp[s - k]
        mp[s] += 1
    return count`,
    },
  },
  {
    id: 'h7', topic: 'hashing', title: 'First Non-Repeating Character', difficulty: 'Easy',
    description: 'Find the first character in a string that appears only once.',
    approach: 'Count frequencies, then scan again to find first with count 1.',
    time: 'O(n)', space: 'O(k)',
    solutions: {
      cpp: `char firstUniqChar(string s) {
    unordered_map<char,int> f;
    for (char c : s) f[c]++;
    for (char c : s) if (f[c] == 1) return c;
    return '\\0';
}`,
      java: `public char firstUniqChar(String s) {
    Map<Character, Integer> f = new HashMap<>();
    for (char c : s.toCharArray()) f.merge(c, 1, Integer::sum);
    for (char c : s.toCharArray()) if (f.get(c) == 1) return c;
    return ' ';
}`,
      python: `from collections import Counter
def first_uniq_char(s):
    f = Counter(s)
    for c in s:
        if f[c] == 1: return c
    return None`,
    },
  },
  {
    id: 'h8', topic: 'hashing', title: 'Top K Frequent Elements', difficulty: 'Medium',
    description: 'Return the k most frequent elements.',
    approach: 'Count frequencies with hash map. Use min-heap of size k to keep top k.',
    time: 'O(n log k)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> topKFrequent(vector<int>& a, int k) {
    unordered_map<int,int> f;
    for (int x : a) f[x]++;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    for (auto& [v, c] : f) {
        pq.push({c, v});
        if (pq.size() > k) pq.pop();
    }
    vector<int> res;
    while (!pq.empty()) { res.push_back(pq.top().second); pq.pop(); }
    return res;
}`,
      java: `public int[] topKFrequent(int[] a, int k) {
    Map<Integer, Integer> f = new HashMap<>();
    for (int x : a) f.merge(x, 1, Integer::sum);
    PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> x[1] - y[1]);
    for (var e : f.entrySet()) {
        pq.offer(new int[]{e.getKey(), e.getValue()});
        if (pq.size() > k) pq.poll();
    }
    int[] res = new int[k];
    for (int i = k - 1; i >= 0; i--) res[i] = pq.poll()[0];
    return res;
}`,
      python: `from collections import Counter
import heapq
def top_k_frequent(a, k):
    f = Counter(a)
    return heapq.nlargest(k, f, key=f.get)`,
    },
  },
  {
    id: 'h9', topic: 'hashing', title: 'Intersection of Two Arrays', difficulty: 'Easy',
    description: 'Return unique elements that appear in both arrays.',
    approach: 'Store the first array in a set. Iterate the second, add to result when present.',
    time: 'O(n + m)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> intersection(vector<int>& a, vector<int>& b) {
    unordered_set<int> s(a.begin(), a.end());
    vector<int> res;
    for (int x : b)
        if (s.count(x)) { res.push_back(x); s.erase(x); }
    return res;
}`,
      java: `public int[] intersection(int[] a, int[] b) {
    Set<Integer> s = new HashSet<>();
    for (int x : a) s.add(x);
    List<Integer> res = new ArrayList<>();
    for (int x : b) if (s.remove(x)) res.add(x);
    int[] out = new int[res.size()];
    for (int i = 0; i < out.length; i++) out[i] = res.get(i);
    return out;
}`,
      python: `def intersection(a, b):
    s = set(a)
    return list({x for x in b if x in s})`,
    },
  },
  {
    id: 'h10', topic: 'hashing', title: 'Longest Substring with At Most K Distinct', difficulty: 'Medium',
    description: 'Length of longest substring containing at most k distinct characters.',
    approach: 'Sliding window with frequency map. Shrink while distinct count > k.',
    time: 'O(n)', space: 'O(k)',
    solutions: {
      cpp: `int lengthOfLongestSubstringKDistinct(string s, int k) {
    unordered_map<char,int> f;
    int left = 0, best = 0;
    for (int right = 0; right < s.size(); right++) {
        f[s[right]]++;
        while (f.size() > k) {
            if (--f[s[left]] == 0) f.erase(s[left]);
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}`,
      java: `public int lengthOfLongestSubstringKDistinct(String s, int k) {
    Map<Character, Integer> f = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        f.merge(s.charAt(right), 1, Integer::sum);
        while (f.size() > k) {
            char c = s.charAt(left++);
            if (f.merge(c, -1, Integer::sum) == 0) f.remove(c);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      python: `from collections import defaultdict
def longest_k_distinct(s, k):
    f = defaultdict(int)
    left = best = 0
    for right, c in enumerate(s):
        f[c] += 1
        while len(f) > k:
            f[s[left]] -= 1
            if f[s[left]] == 0: del f[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,
    },
  },

  // ═════════════════════════ LINKED LIST (10) ═════════════════════════
  {
    id: 'l1', topic: 'linkedlist', title: 'Reverse a Linked List', difficulty: 'Easy',
    description: 'Reverse a singly linked list and return the new head.',
    approach: 'Walk through and flip each node’s next pointer to point to the previous node.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = NULL, *cur = head;
    while (cur) {
        ListNode* next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}`,
      java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, cur = head;
    while (cur != null) {
        ListNode next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}`,
      python: `def reverse_list(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev`,
    },
  },
  {
    id: 'l2', topic: 'linkedlist', title: 'Linked List Cycle', difficulty: 'Easy',
    description: 'Return true if the linked list contains a cycle.',
    approach: 'Floyd’s algorithm: slow moves 1 step, fast moves 2 steps. If they meet, there is a cycle.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
      java: `public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
      python: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False`,
    },
  },
  {
    id: 'l3', topic: 'linkedlist', title: 'Merge Two Sorted Lists', difficulty: 'Easy',
    description: 'Merge two sorted linked lists into one sorted list.',
    approach: 'Use a dummy head. Repeatedly attach the smaller of the two current nodes.',
    time: 'O(n + m)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* mergeTwoLists(ListNode* a, ListNode* b) {
    ListNode dummy(0), *tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}`,
      java: `public ListNode mergeTwoLists(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = (a != null) ? a : b;
    return dummy.next;
}`,
      python: `def merge_two_lists(a, b):
    dummy = tail = ListNode(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`,
    },
  },
  {
    id: 'l4', topic: 'linkedlist', title: 'Middle of Linked List', difficulty: 'Easy',
    description: 'Return the middle node of a linked list.',
    approach: 'Slow moves 1, fast moves 2. When fast reaches end, slow is at middle.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* middleNode(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
      java: `public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
      python: `def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
    },
  },
  {
    id: 'l5', topic: 'linkedlist', title: 'Remove Nth Node From End', difficulty: 'Medium',
    description: 'Remove the nth node from the end and return the head.',
    approach: 'Advance fast n steps. Move both until fast hits end. Slow is just before target.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0); dummy.next = head;
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i <= n; i++) fast = fast->next;
    while (fast) { slow = slow->next; fast = fast->next; }
    slow->next = slow->next->next;
    return dummy.next;
}`,
      java: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0); dummy.next = head;
    ListNode slow = dummy, fast = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;
    while (fast != null) { slow = slow.next; fast = fast.next; }
    slow.next = slow.next.next;
    return dummy.next;
}`,
      python: `def remove_nth_from_end(head, n):
    dummy = ListNode(0); dummy.next = head
    slow = fast = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
    },
  },
  {
    id: 'l6', topic: 'linkedlist', title: 'Palindrome Linked List', difficulty: 'Easy',
    description: 'Check whether a linked list reads the same forwards and backwards.',
    approach: 'Find middle, reverse second half, compare with first half.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `bool isPalindrome(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode *prev = NULL;
    while (slow) { ListNode* n = slow->next; slow->next = prev; prev = slow; slow = n; }
    while (prev) {
        if (head->val != prev->val) return false;
        head = head->next; prev = prev->next;
    }
    return true;
}`,
      java: `public boolean isPalindrome(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
    ListNode prev = null;
    while (slow != null) { ListNode n = slow.next; slow.next = prev; prev = slow; slow = n; }
    while (prev != null) {
        if (head.val != prev.val) return false;
        head = head.next; prev = prev.next;
    }
    return true;
}`,
      python: `def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    while prev:
        if head.val != prev.val: return False
        head = head.next
        prev = prev.next
    return True`,
    },
  },
  {
    id: 'l7', topic: 'linkedlist', title: 'Intersection of Two Linked Lists', difficulty: 'Easy',
    description: 'Find the node at which two singly linked lists intersect.',
    approach: 'Two pointers switch heads when reaching end. They meet at intersection (or null).',
    time: 'O(n + m)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* getIntersectionNode(ListNode* a, ListNode* b) {
    ListNode *p = a, *q = b;
    while (p != q) {
        p = p ? p->next : b;
        q = q ? q->next : a;
    }
    return p;
}`,
      java: `public ListNode getIntersectionNode(ListNode a, ListNode b) {
    ListNode p = a, q = b;
    while (p != q) {
        p = (p != null) ? p.next : b;
        q = (q != null) ? q.next : a;
    }
    return p;
}`,
      python: `def get_intersection_node(a, b):
    p, q = a, b
    while p is not q:
        p = p.next if p else b
        q = q.next if q else a
    return p`,
    },
  },
  {
    id: 'l8', topic: 'linkedlist', title: 'Add Two Numbers', difficulty: 'Medium',
    description: 'Two linked lists represent digits in reverse order. Add and return sum as linked list.',
    approach: 'Iterate both lists with a carry. Digit = sum % 10, carry = sum / 10.',
    time: 'O(max(n, m))', space: 'O(max(n, m))',
    solutions: {
      cpp: `ListNode* addTwoNumbers(ListNode* a, ListNode* b) {
    ListNode dummy(0), *tail = &dummy;
    int carry = 0;
    while (a || b || carry) {
        int s = carry;
        if (a) { s += a->val; a = a->next; }
        if (b) { s += b->val; b = b->next; }
        carry = s / 10;
        tail->next = new ListNode(s % 10);
        tail = tail->next;
    }
    return dummy.next;
}`,
      java: `public ListNode addTwoNumbers(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), tail = dummy;
    int carry = 0;
    while (a != null || b != null || carry != 0) {
        int s = carry;
        if (a != null) { s += a.val; a = a.next; }
        if (b != null) { s += b.val; b = b.next; }
        carry = s / 10;
        tail.next = new ListNode(s % 10);
        tail = tail.next;
    }
    return dummy.next;
}`,
      python: `def add_two_numbers(a, b):
    dummy = tail = ListNode(0)
    carry = 0
    while a or b or carry:
        s = carry
        if a: s += a.val; a = a.next
        if b: s += b.val; b = b.next
        carry = s // 10
        tail.next = ListNode(s % 10)
        tail = tail.next
    return dummy.next`,
    },
  },
  {
    id: 'l9', topic: 'linkedlist', title: 'Delete Duplicates (Sorted List)', difficulty: 'Easy',
    description: 'Remove duplicate values from a sorted linked list.',
    approach: 'Walk the list. If current equals next, skip next; otherwise advance.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* deleteDuplicates(ListNode* head) {
    ListNode* cur = head;
    while (cur && cur->next) {
        if (cur->val == cur->next->val) cur->next = cur->next->next;
        else cur = cur->next;
    }
    return head;
}`,
      java: `public ListNode deleteDuplicates(ListNode head) {
    ListNode cur = head;
    while (cur != null && cur.next != null) {
        if (cur.val == cur.next.val) cur.next = cur.next.next;
        else cur = cur.next;
    }
    return head;
}`,
      python: `def delete_duplicates(head):
    cur = head
    while cur and cur.next:
        if cur.val == cur.next.val:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return head`,
    },
  },
  {
    id: 'l10', topic: 'linkedlist', title: 'Rotate List Right by K', difficulty: 'Medium',
    description: 'Rotate a linked list to the right by k places.',
    approach: 'Make circular, find new tail (length - k % length), break the circle.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `ListNode* rotateRight(ListNode* head, int k) {
    if (!head || !head->next) return head;
    int n = 1;
    ListNode* tail = head;
    while (tail->next) { tail = tail->next; n++; }
    tail->next = head;
    k %= n;
    int steps = n - k;
    ListNode* newTail = head;
    for (int i = 0; i < steps - 1; i++) newTail = newTail->next;
    ListNode* newHead = newTail->next;
    newTail->next = NULL;
    return newHead;
}`,
      java: `public ListNode rotateRight(ListNode head, int k) {
    if (head == null || head.next == null) return head;
    int n = 1;
    ListNode tail = head;
    while (tail.next != null) { tail = tail.next; n++; }
    tail.next = head;
    k %= n;
    int steps = n - k;
    ListNode newTail = head;
    for (int i = 0; i < steps - 1; i++) newTail = newTail.next;
    ListNode newHead = newTail.next;
    newTail.next = null;
    return newHead;
}`,
      python: `def rotate_right(head, k):
    if not head or not head.next: return head
    n, tail = 1, head
    while tail.next:
        tail = tail.next
        n += 1
    tail.next = head
    k %= n
    new_tail = head
    for _ in range(n - k - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    return new_head`,
    },
  },

  // ═════════════════════════ STACK & QUEUE (10) ═════════════════════════
  {
    id: 's1', topic: 'stackqueue', title: 'Valid Parentheses', difficulty: 'Easy',
    description: 'Given a string of brackets ()[]{}, check whether it is valid.',
    approach: 'Push openers on a stack. For a closer, top must be its matching opener.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else if (c == ')' || c == '}' || c == ']') {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '[')) return false;
        } else return false;
    }
    return st.empty();
}`,
      java: `public boolean isValid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else if (c == ')' || c == '}' || c == ']') {
            if (st.isEmpty()) return false;
            char t = st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '[')) return false;
        } else return false;
    }
    return st.isEmpty();
}`,
      python: `def is_valid(s):
    pairs = {')': '(', '}': '{', ']': '['}
    openers = set(pairs.values())
    st = []
    for c in s:
        if c in pairs:
            if not st or st.pop() != pairs[c]: return False
        elif c in openers: st.append(c)
        else: return False
    return not st`,
    },
  },
  {
    id: 's2', topic: 'stackqueue', title: 'Next Greater Element', difficulty: 'Medium',
    description: 'For each element find the first greater element to its right. -1 if none.',
    approach: 'Traverse from right with a stack. Pop smaller elements; the top is the answer.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> nextGreater(vector<int>& a) {
    int n = a.size();
    vector<int> res(n, -1);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= a[i]) st.pop();
        if (!st.empty()) res[i] = st.top();
        st.push(a[i]);
    }
    return res;
}`,
      java: `public int[] nextGreater(int[] a) {
    int n = a.length;
    int[] res = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.isEmpty() && st.peek() <= a[i]) st.pop();
        res[i] = st.isEmpty() ? -1 : st.peek();
        st.push(a[i]);
    }
    return res;
}`,
      python: `def next_greater(a):
    n = len(a)
    res = [-1] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and st[-1] <= a[i]: st.pop()
        if st: res[i] = st[-1]
        st.append(a[i])
    return res`,
    },
  },
  {
    id: 's3', topic: 'stackqueue', title: 'Min Stack', difficulty: 'Medium',
    description: 'Design a stack with push, pop, top, getMin in O(1).',
    approach: 'Keep a second stack of minimums. On push, also push min(new, currentMin).',
    time: 'O(1) per op', space: 'O(n)',
    solutions: {
      cpp: `class MinStack {
    stack<int> s, mins;
public:
    void push(int x) {
        s.push(x);
        mins.push(mins.empty() ? x : min(x, mins.top()));
    }
    void pop() { s.pop(); mins.pop(); }
    int top() { return s.top(); }
    int getMin() { return mins.top(); }
};`,
      java: `class MinStack {
    private Deque<Integer> s = new ArrayDeque<>();
    private Deque<Integer> mins = new ArrayDeque<>();
    public void push(int x) {
        s.push(x);
        mins.push(mins.isEmpty() ? x : Math.min(x, mins.peek()));
    }
    public void pop() { s.pop(); mins.pop(); }
    public int top() { return s.peek(); }
    public int getMin() { return mins.peek(); }
}`,
      python: `class MinStack:
    def __init__(self):
        self.s = []
        self.mins = []
    def push(self, x):
        self.s.append(x)
        self.mins.append(min(x, self.mins[-1]) if self.mins else x)
    def pop(self):
        self.s.pop(); self.mins.pop()
    def top(self): return self.s[-1]
    def get_min(self): return self.mins[-1]`,
    },
  },
  {
    id: 's4', topic: 'stackqueue', title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium',
    description: 'Evaluate an RPN expression given as an array of tokens.',
    approach: 'Push operands on a stack. For an operator, pop two, apply, push result.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `int evalRPN(vector<string>& tokens) {
    stack<int> st;
    for (auto& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else st.push(stoi(t));
    }
    return st.top();
}`,
      java: `public int evalRPN(String[] tokens) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String t : tokens) {
        switch (t) {
            case "+": { int b = st.pop(), a = st.pop(); st.push(a + b); break; }
            case "-": { int b = st.pop(), a = st.pop(); st.push(a - b); break; }
            case "*": { int b = st.pop(), a = st.pop(); st.push(a * b); break; }
            case "/": { int b = st.pop(), a = st.pop(); st.push(a / b); break; }
            default: st.push(Integer.parseInt(t));
        }
    }
    return st.pop();
}`,
      python: `def eval_rpn(tokens):
    st = []
    for t in tokens:
        if t in ('+', '-', '*', '/'):
            b = st.pop(); a = st.pop()
            if t == '+': st.append(a + b)
            elif t == '-': st.append(a - b)
            elif t == '*': st.append(a * b)
            else: st.append(int(a / b))
        else: st.append(int(t))
    return st[0]`,
    },
  },
  {
    id: 's5', topic: 'stackqueue', title: 'Daily Temperatures', difficulty: 'Medium',
    description: 'For each day, how many days until a warmer temperature?',
    approach: 'Monotonic decreasing stack of indices. Pop colder indices and fill wait times.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> dailyTemperatures(vector<int>& t) {
    int n = t.size();
    vector<int> res(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && t[i] > t[st.top()]) {
            res[st.top()] = i - st.top();
            st.pop();
        }
        st.push(i);
    }
    return res;
}`,
      java: `public int[] dailyTemperatures(int[] t) {
    int n = t.length;
    int[] res = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!st.isEmpty() && t[i] > t[st.peek()]) {
            res[st.peek()] = i - st.peek();
            st.pop();
        }
        st.push(i);
    }
    return res;
}`,
      python: `def daily_temperatures(t):
    n = len(t)
    res = [0] * n
    st = []
    for i in range(n):
        while st and t[i] > t[st[-1]]:
            res[st[-1]] = i - st[-1]
            st.pop()
        st.append(i)
    return res`,
    },
  },
  {
    id: 's6', topic: 'stackqueue', title: 'Implement Queue Using Stacks', difficulty: 'Easy',
    description: 'Implement a FIFO queue using two LIFO stacks.',
    approach: 'Push into inStack. For pop/peek, if outStack empty, transfer all from inStack.',
    time: 'O(1) amortized', space: 'O(n)',
    solutions: {
      cpp: `class MyQueue {
    stack<int> in, out;
    void shift() {
        if (out.empty())
            while (!in.empty()) { out.push(in.top()); in.pop(); }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { shift(); int v = out.top(); out.pop(); return v; }
    int peek() { shift(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};`,
      java: `class MyQueue {
    private Deque<Integer> in = new ArrayDeque<>();
    private Deque<Integer> out = new ArrayDeque<>();
    private void shift() {
        if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
    }
    public void push(int x) { in.push(x); }
    public int pop() { shift(); return out.pop(); }
    public int peek() { shift(); return out.peek(); }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
      python: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []
    def _shift(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
    def push(self, x): self.in_stack.append(x)
    def pop(self): self._shift(); return self.out_stack.pop()
    def peek(self): self._shift(); return self.out_stack[-1]
    def empty(self): return not self.in_stack and not self.out_stack`,
    },
  },
  {
    id: 's7', topic: 'stackqueue', title: 'Sliding Window Maximum', difficulty: 'Hard',
    description: 'For each window of size k, return the maximum value.',
    approach: 'Monotonic deque. Remove indices out of window and smaller values from the back.',
    time: 'O(n)', space: 'O(k)',
    solutions: {
      cpp: `vector<int> maxSlidingWindow(vector<int>& a, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < a.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}`,
      java: `public int[] maxSlidingWindow(int[] a, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] res = new int[a.length - k + 1];
    int idx = 0;
    for (int i = 0; i < a.length; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
        while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
        dq.offerLast(i);
        if (i >= k - 1) res[idx++] = a[dq.peekFirst()];
    }
    return res;
}`,
      python: `from collections import deque
def max_sliding_window(a, k):
    dq = deque()
    res = []
    for i, x in enumerate(a):
        if dq and dq[0] <= i - k: dq.popleft()
        while dq and a[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if i >= k - 1: res.append(a[dq[0]])
    return res`,
    },
  },
  {
    id: 's8', topic: 'stackqueue', title: 'Largest Rectangle in Histogram', difficulty: 'Hard',
    description: 'Find the largest rectangle area in a histogram.',
    approach: 'Monotonic increasing stack. When smaller bar appears, pop and compute area.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `int largestRectangleArea(vector<int>& h) {
    stack<int> st;
    int best = 0, n = h.size();
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.top()] > cur) {
            int height = h[st.top()]; st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
      java: `public int largestRectangleArea(int[] h) {
    Deque<Integer> st = new ArrayDeque<>();
    int best = 0, n = h.length;
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.isEmpty() && h[st.peek()] > cur) {
            int height = h[st.pop()];
            int width = st.isEmpty() ? i : i - st.peek() - 1;
            best = Math.max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
      python: `def largest_rectangle_area(h):
    st = []
    best = 0
    n = len(h)
    for i in range(n + 1):
        cur = 0 if i == n else h[i]
        while st and h[st[-1]] > cur:
            height = h[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,
    },
  },
  {
    id: 's9', topic: 'stackqueue', title: 'Remove K Digits', difficulty: 'Medium',
    description: 'Remove k digits from a number string to make the smallest possible number.',
    approach: 'Monotonic increasing stack. Pop while top > current and k > 0. Trim leading zeros.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `string removeKdigits(string num, int k) {
    string st;
    for (char c : num) {
        while (k > 0 && !st.empty() && st.back() > c) { st.pop_back(); k--; }
        st.push_back(c);
    }
    while (k-- > 0 && !st.empty()) st.pop_back();
    int i = 0;
    while (i < st.size() && st[i] == '0') i++;
    st = st.substr(i);
    return st.empty() ? "0" : st;
}`,
      java: `public String removeKdigits(String num, int k) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : num.toCharArray()) {
        while (k > 0 && !st.isEmpty() && st.peekLast() > c) { st.pollLast(); k--; }
        st.offerLast(c);
    }
    while (k-- > 0 && !st.isEmpty()) st.pollLast();
    StringBuilder sb = new StringBuilder();
    for (char c : st) sb.append(c);
    int i = 0;
    while (i < sb.length() && sb.charAt(i) == '0') i++;
    String res = sb.substring(i);
    return res.isEmpty() ? "0" : res;
}`,
      python: `def remove_k_digits(num, k):
    st = []
    for c in num:
        while k > 0 and st and st[-1] > c:
            st.pop(); k -= 1
        st.append(c)
    while k > 0 and st:
        st.pop(); k -= 1
    res = ''.join(st).lstrip('0')
    return res or '0'`,
    },
  },
  {
    id: 's10', topic: 'stackqueue', title: 'Stock Span Problem', difficulty: 'Medium',
    description: 'For each day, count consecutive days before (including today) with price <= today.',
    approach: 'Monotonic stack of (price, span). Pop while top price <= current, add its span.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> stockSpan(vector<int>& prices) {
    vector<int> res;
    stack<pair<int,int>> st;
    for (int p : prices) {
        int span = 1;
        while (!st.empty() && st.top().first <= p) {
            span += st.top().second; st.pop();
        }
        st.push({p, span});
        res.push_back(span);
    }
    return res;
}`,
      java: `public int[] stockSpan(int[] prices) {
    int n = prices.length;
    int[] res = new int[n];
    Deque<int[]> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        int span = 1;
        while (!st.isEmpty() && st.peek()[0] <= prices[i]) span += st.pop()[1];
        st.push(new int[]{prices[i], span});
        res[i] = span;
    }
    return res;
}`,
      python: `def stock_span(prices):
    st = []
    res = []
    for p in prices:
        span = 1
        while st and st[-1][0] <= p:
            span += st.pop()[1]
        st.append((p, span))
        res.append(span)
    return res`,
    },
  },

  // ═════════════════════════ TREES (10) ═════════════════════════
  {
    id: 't1', topic: 'trees', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy',
    description: 'Return the height (maximum depth) of a binary tree.',
    approach: 'Depth = 1 + max(depth of left, depth of right). Empty tree has depth 0.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
      java: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      python: `def max_depth(root):
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
    },
  },
  {
    id: 't2', topic: 'trees', title: 'Level Order Traversal (BFS)', difficulty: 'Medium',
    description: 'Return node values level by level.',
    approach: 'Use a queue. For each level, process exactly queue size nodes.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int size = q.size();
        vector<int> level;
        while (size--) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(level);
    }
    return res;
}`,
      java: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new LinkedList<>();
    q.add(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.add(node.left);
            if (node.right != null) q.add(node.right);
        }
        res.add(level);
    }
    return res;
}`,
      python: `from collections import deque
def level_order(root):
    res = []
    if not root: return res
    q = deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
    },
  },
  {
    id: 't3', topic: 'trees', title: 'Validate Binary Search Tree', difficulty: 'Medium',
    description: 'Check whether a binary tree is a valid BST.',
    approach: 'Pass allowed range (low, high) down recursion. Every node must lie strictly inside.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `bool check(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return check(node->left, lo, node->val) && check(node->right, node->val, hi);
}
bool isValidBST(TreeNode* root) { return check(root, LLONG_MIN, LLONG_MAX); }`,
      java: `private boolean check(TreeNode node, long lo, long hi) {
    if (node == null) return true;
    if (node.val <= lo || node.val >= hi) return false;
    return check(node.left, lo, node.val) && check(node.right, node.val, hi);
}
public boolean isValidBST(TreeNode root) { return check(root, Long.MIN_VALUE, Long.MAX_VALUE); }`,
      python: `def is_valid_bst(root, lo=float('-inf'), hi=float('inf')):
    if not root: return True
    if root.val <= lo or root.val >= hi: return False
    return (is_valid_bst(root.left, lo, root.val) and
            is_valid_bst(root.right, root.val, hi))`,
    },
  },
  {
    id: 't4', topic: 'trees', title: 'Invert Binary Tree', difficulty: 'Easy',
    description: 'Mirror a binary tree (swap left and right children recursively).',
    approach: 'Swap children, then recurse into both subtrees.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `TreeNode* invertTree(TreeNode* root) {
    if (!root) return NULL;
    swap(root->left, root->right);
    invertTree(root->left);
    invertTree(root->right);
    return root;
}`,
      java: `public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode t = root.left; root.left = root.right; root.right = t;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`,
      python: `def invert_tree(root):
    if not root: return None
    root.left, root.right = root.right, root.left
    invert_tree(root.left)
    invert_tree(root.right)
    return root`,
    },
  },
  {
    id: 't5', topic: 'trees', title: 'Symmetric Tree', difficulty: 'Easy',
    description: 'Check whether a binary tree is a mirror of itself.',
    approach: 'Helper compares left and right subtrees: values equal, and outer/inner pairs mirror.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `bool mirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return mirror(a->left, b->right) && mirror(a->right, b->left);
}
bool isSymmetric(TreeNode* root) { return !root || mirror(root->left, root->right); }`,
      java: `private boolean mirror(TreeNode a, TreeNode b) {
    if (a == null && b == null) return true;
    if (a == null || b == null || a.val != b.val) return false;
    return mirror(a.left, b.right) && mirror(a.right, b.left);
}
public boolean isSymmetric(TreeNode root) { return root == null || mirror(root.left, root.right); }`,
      python: `def is_symmetric(root):
    def mirror(a, b):
        if not a and not b: return True
        if not a or not b or a.val != b.val: return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)
    return not root or mirror(root.left, root.right)`,
    },
  },
  {
    id: 't6', topic: 'trees', title: 'Lowest Common Ancestor (BST)', difficulty: 'Easy',
    description: 'Find the lowest common ancestor of two nodes in a BST.',
    approach: 'Walk down from root. If both values smaller, go left. If both larger, go right. Else return current.',
    time: 'O(h)', space: 'O(1)',
    solutions: {
      cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    while (root) {
        if (p->val < root->val && q->val < root->val) root = root->left;
        else if (p->val > root->val && q->val > root->val) root = root->right;
        else return root;
    }
    return NULL;
}`,
      java: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}`,
      python: `def lowest_common_ancestor(root, p, q):
    while root:
        if p.val < root.val and q.val < root.val: root = root.left
        elif p.val > root.val and q.val > root.val: root = root.right
        else: return root
    return None`,
    },
  },
  {
    id: 't7', topic: 'trees', title: 'Diameter of Binary Tree', difficulty: 'Easy',
    description: 'Return the length of the diameter of a binary tree.',
    approach: 'DFS returns height. At each node, update best = leftHeight + rightHeight.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `int best = 0;
int dfs(TreeNode* node) {
    if (!node) return 0;
    int l = dfs(node->left), r = dfs(node->right);
    best = max(best, l + r);
    return 1 + max(l, r);
}
int diameterOfBinaryTree(TreeNode* root) { dfs(root); return best; }`,
      java: `int best = 0;
private int dfs(TreeNode node) {
    if (node == null) return 0;
    int l = dfs(node.left), r = dfs(node.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
}
public int diameterOfBinaryTree(TreeNode root) { dfs(root); return best; }`,
      python: `def diameter_of_binary_tree(root):
    best = 0
    def dfs(node):
        nonlocal best
        if not node: return 0
        l, r = dfs(node.left), dfs(node.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    dfs(root)
    return best`,
    },
  },
  {
    id: 't8', topic: 'trees', title: 'Path Sum', difficulty: 'Easy',
    description: 'Check whether there is a root-to-leaf path whose sum equals target.',
    approach: 'Recurse: subtract node value from target. At leaf, check if target became 0.',
    time: 'O(n)', space: 'O(h)',
    solutions: {
      cpp: `bool hasPathSum(TreeNode* root, int target) {
    if (!root) return false;
    if (!root->left && !root->right) return target == root->val;
    return hasPathSum(root->left, target - root->val) ||
           hasPathSum(root->right, target - root->val);
}`,
      java: `public boolean hasPathSum(TreeNode root, int target) {
    if (root == null) return false;
    if (root.left == null && root.right == null) return target == root.val;
    return hasPathSum(root.left, target - root.val) ||
           hasPathSum(root.right, target - root.val);
}`,
      python: `def has_path_sum(root, target):
    if not root: return False
    if not root.left and not root.right: return target == root.val
    return (has_path_sum(root.left, target - root.val) or
            has_path_sum(root.right, target - root.val))`,
    },
  },
  {
    id: 't9', topic: 'trees', title: 'Right Side View', difficulty: 'Medium',
    description: 'Return the rightmost node value at each level.',
    approach: 'BFS level order; take the last node value per level.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `vector<int> rightSideView(TreeNode* root) {
    vector<int> res;
    if (!root) return res;
    queue<TreeNode*> q; q.push(root);
    while (!q.empty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode* n = q.front(); q.pop();
            if (i == size - 1) res.push_back(n->val);
            if (n->left) q.push(n->left);
            if (n->right) q.push(n->right);
        }
    }
    return res;
}`,
      java: `public List<Integer> rightSideView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new LinkedList<>();
    q.add(root);
    while (!q.isEmpty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode n = q.poll();
            if (i == size - 1) res.add(n.val);
            if (n.left != null) q.add(n.left);
            if (n.right != null) q.add(n.right);
        }
    }
    return res;
}`,
      python: `from collections import deque
def right_side_view(root):
    res = []
    if not root: return res
    q = deque([root])
    while q:
        size = len(q)
        for i in range(size):
            n = q.popleft()
            if i == size - 1: res.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
    return res`,
    },
  },
  {
    id: 't10', topic: 'trees', title: 'Kth Smallest Element in BST', difficulty: 'Medium',
    description: 'Return the kth smallest value in a BST.',
    approach: 'Inorder traversal gives sorted order. Stop at kth node.',
    time: 'O(h + k)', space: 'O(h)',
    solutions: {
      cpp: `void inorder(TreeNode* node, int& k, int& result) {
    if (!node) return;
    inorder(node->left, k, result);
    if (--k == 0) { result = node->val; return; }
    inorder(node->right, k, result);
}
int kthSmallest(TreeNode* root, int k) { int r = 0; inorder(root, k, r); return r; }`,
      java: `private int count = 0, result = 0;
private void inorder(TreeNode node, int k) {
    if (node == null) return;
    inorder(node.left, k);
    if (++count == k) { result = node.val; return; }
    inorder(node.right, k);
}
public int kthSmallest(TreeNode root, int k) { inorder(root, k); return result; }`,
      python: `def kth_smallest(root, k):
    st, node = [], root
    while st or node:
        while node:
            st.append(node)
            node = node.left
        node = st.pop()
        k -= 1
        if k == 0: return node.val
        node = node.right`,
    },
  },

  // ═════════════════════════ SORTING & SEARCH (10) ═════════════════════════
  {
    id: 'sr1', topic: 'sorting', title: 'Binary Search', difficulty: 'Easy',
    description: 'Find the index of a target in a sorted array, or -1.',
    approach: 'Compare with middle, discard half of the array each step.',
    time: 'O(log n)', space: 'O(1)',
    solutions: {
      cpp: `int binarySearch(vector<int>& a, int target) {
    int lo = 0, hi = a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      java: `public int binarySearch(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      python: `def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target: return mid
        if a[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1`,
    },
  },
  {
    id: 'sr2', topic: 'sorting', title: 'Merge Sort', difficulty: 'Medium',
    description: 'Sort an array using merge sort.',
    approach: 'Divide into halves, sort recursively, merge sorted halves.',
    time: 'O(n log n)', space: 'O(n)',
    solutions: {
      cpp: `void merge(vector<int>& a, int l, int m, int r) {
    vector<int> t;
    int i = l, j = m + 1;
    while (i <= m && j <= r) t.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) t.push_back(a[i++]);
    while (j <= r) t.push_back(a[j++]);
    for (int k = 0; k < t.size(); k++) a[l + k] = t[k];
}
void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
      java: `void merge(int[] a, int l, int m, int r) {
    int[] t = new int[r - l + 1];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) t[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (k = 0; k < t.length; k++) a[l + k] = t[k];
}
void mergeSort(int[] a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
      python: `def merge_sort(a):
    if len(a) <= 1: return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]: res.append(left[i]); i += 1
        else: res.append(right[j]); j += 1
    return res + left[i:] + right[j:]`,
    },
  },
  {
    id: 'sr3', topic: 'sorting', title: 'Quick Sort', difficulty: 'Medium',
    description: 'Sort an array using quick sort.',
    approach: 'Partition around pivot, recursively sort left and right partitions.',
    time: 'O(n log n) avg', space: 'O(log n)',
    solutions: {
      cpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) swap(a[++i], a[j]);
    swap(a[i + 1], a[hi]);
    return i + 1;
}
void quickSort(vector<int>& a, int lo, int hi) {
    if (lo < hi) {
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }
}`,
      java: `int partition(int[] a, int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) { int t = a[++i]; a[i] = a[j]; a[j] = t; }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    return i + 1;
}
void quickSort(int[] a, int lo, int hi) {
    if (lo < hi) {
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }
}`,
      python: `def quick_sort(a):
    if len(a) <= 1: return a
    pivot = a[len(a) // 2]
    left = [x for x in a if x < pivot]
    mid = [x for x in a if x == pivot]
    right = [x for x in a if x > pivot]
    return quick_sort(left) + mid + quick_sort(right)`,
    },
  },
  {
    id: 'sr4', topic: 'sorting', title: 'Bubble Sort', difficulty: 'Easy',
    description: 'Sort an array using bubble sort.',
    approach: 'Repeatedly swap adjacent elements if out of order. Largest bubbles to end each pass.',
    time: 'O(n²)', space: 'O(1)',
    solutions: {
      cpp: `void bubbleSort(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);
}`,
      java: `public void bubbleSort(int[] a) {
    int n = a.length;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
}`,
      python: `def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a`,
    },
  },
  {
    id: 'sr5', topic: 'sorting', title: 'Selection Sort', difficulty: 'Easy',
    description: 'Sort an array using selection sort.',
    approach: 'Find the minimum from i to end, swap with position i.',
    time: 'O(n²)', space: 'O(1)',
    solutions: {
      cpp: `void selectionSort(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[minIdx]) minIdx = j;
        swap(a[i], a[minIdx]);
    }
}`,
      java: `public void selectionSort(int[] a) {
    int n = a.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[minIdx]) minIdx = j;
        int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
    }
}`,
      python: `def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if a[j] < a[min_idx]: min_idx = j
        a[i], a[min_idx] = a[min_idx], a[i]
    return a`,
    },
  },
  {
    id: 'sr6', topic: 'sorting', title: 'Insertion Sort', difficulty: 'Easy',
    description: 'Sort an array using insertion sort.',
    approach: 'Insert each element into the sorted portion on the left.',
    time: 'O(n²)', space: 'O(1)',
    solutions: {
      cpp: `void insertionSort(vector<int>& a) {
    for (int i = 1; i < a.size(); i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
}`,
      java: `public void insertionSort(int[] a) {
    for (int i = 1; i < a.length; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
}`,
      python: `def insertion_sort(a):
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]; j -= 1
        a[j + 1] = key
    return a`,
    },
  },
  {
    id: 'sr7', topic: 'sorting', title: 'Search in Rotated Sorted Array', difficulty: 'Medium',
    description: 'Find target index in a rotated sorted array.',
    approach: 'Modified binary search: one half is always sorted. Decide which half target lies in.',
    time: 'O(log n)', space: 'O(1)',
    solutions: {
      cpp: `int search(vector<int>& a, int target) {
    int lo = 0, hi = a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) {
            if (target >= a[lo] && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (target > a[mid] && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
      java: `public int search(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) {
            if (target >= a[lo] && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (target > a[mid] && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
      python: `def search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target: return mid
        if a[lo] <= a[mid]:
            if a[lo] <= target < a[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if a[mid] < target <= a[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
    },
  },
  {
    id: 'sr8', topic: 'sorting', title: 'Find Peak Element', difficulty: 'Medium',
    description: 'Find an index where the element is greater than its neighbors.',
    approach: 'Binary search: if a[mid] < a[mid+1] go right, else go left. Peak always exists.',
    time: 'O(log n)', space: 'O(1)',
    solutions: {
      cpp: `int findPeakElement(vector<int>& a) {
    int lo = 0, hi = a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
      java: `public int findPeakElement(int[] a) {
    int lo = 0, hi = a.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
      python: `def find_peak_element(a):
    lo, hi = 0, len(a) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < a[mid + 1]: lo = mid + 1
        else: hi = mid
    return lo`,
    },
  },
  {
    id: 'sr9', topic: 'sorting', title: 'Kth Largest Element', difficulty: 'Medium',
    description: 'Find the kth largest element in an unsorted array.',
    approach: 'Min-heap of size k. Push all elements; pop when size > k. Top is answer.',
    time: 'O(n log k)', space: 'O(k)',
    solutions: {
      cpp: `int findKthLargest(vector<int>& a, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : a) {
        pq.push(x);
        if (pq.size() > k) pq.pop();
    }
    return pq.top();
}`,
      java: `public int findKthLargest(int[] a, int k) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int x : a) {
        pq.offer(x);
        if (pq.size() > k) pq.poll();
    }
    return pq.peek();
}`,
      python: `import heapq
def find_kth_largest(a, k):
    return heapq.nlargest(k, a)[-1]`,
    },
  },
  {
    id: 'sr10', topic: 'sorting', title: 'Count Inversions', difficulty: 'Hard',
    description: 'Count pairs (i, j) where i < j and a[i] > a[j].',
    approach: 'Modified merge sort. During merge, count how many right-half elements are smaller than current left.',
    time: 'O(n log n)', space: 'O(n)',
    solutions: {
      cpp: `long long mergeCount(vector<int>& a, int l, int m, int r) {
    vector<int> t; long long inv = 0;
    int i = l, j = m + 1;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t.push_back(a[i++]);
        else { inv += (m - i + 1); t.push_back(a[j++]); }
    }
    while (i <= m) t.push_back(a[i++]);
    while (j <= r) t.push_back(a[j++]);
    for (int k = 0; k < t.size(); k++) a[l + k] = t[k];
    return inv;
}
long long countInv(vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long c = countInv(a, l, m) + countInv(a, m + 1, r);
    return c + mergeCount(a, l, m, r);
}`,
      java: `long mergeCount(int[] a, int l, int m, int r) {
    int[] t = new int[r - l + 1];
    long inv = 0;
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t[k++] = a[i++];
        else { inv += (m - i + 1); t[k++] = a[j++]; }
    }
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (k = 0; k < t.length; k++) a[l + k] = t[k];
    return inv;
}
long countInv(int[] a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long c = countInv(a, l, m) + countInv(a, m + 1, r);
    return c + mergeCount(a, l, m, r);
}`,
      python: `def count_inv(a):
    def merge_sort(a):
        if len(a) <= 1: return a, 0
        mid = len(a) // 2
        left, li = merge_sort(a[:mid])
        right, ri = merge_sort(a[mid:])
        res, i, j, inv = [], 0, 0, li + ri
        while i < len(left) and j < len(right):
            if left[i] <= right[j]: res.append(left[i]); i += 1
            else: inv += len(left) - i; res.append(right[j]); j += 1
        return res + left[i:] + right[j:], inv
    return merge_sort(a)[1]`,
    },
  },

  // ═════════════════════════ STRINGS (10) ═════════════════════════
  {
    id: 'str1', topic: 'strings', title: 'Valid Anagram (String)', difficulty: 'Easy',
    description: 'Check whether two strings are anagrams.',
    approach: 'Count letters of first, subtract for second. All counts must be zero.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `bool isAnagram(string a, string b) {
    if (a.size() != b.size()) return false;
    int f[26] = {0};
    for (int i = 0; i < a.size(); i++) { f[a[i]-'a']++; f[b[i]-'a']--; }
    for (int x : f) if (x) return false;
    return true;
}`,
      java: `public boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;
    int[] f = new int[26];
    for (int i = 0; i < a.length(); i++) { f[a.charAt(i)-'a']++; f[b.charAt(i)-'a']--; }
    for (int x : f) if (x != 0) return false;
    return true;
}`,
      python: `from collections import Counter
def is_anagram(a, b):
    return Counter(a) == Counter(b)`,
    },
  },
  {
    id: 'str2', topic: 'strings', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium',
    description: 'Find the length of the longest substring with all distinct characters.',
    approach: 'Sliding window. Remember last index of each char; move left past a repeat.',
    time: 'O(n)', space: 'O(k)',
    solutions: {
      cpp: `int lengthOfLongestSubstring(string s) {
    unordered_map<char,int> last;
    int left = 0, best = 0;
    for (int right = 0; right < s.size(); right++) {
        if (last.count(s[right]) && last[s[right]] >= left)
            left = last[s[right]] + 1;
        last[s[right]] = right;
        best = max(best, right - left + 1);
    }
    return best;
}`,
      java: `public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> last = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last.containsKey(c) && last.get(c) >= left) left = last.get(c) + 1;
        last.put(c, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      python: `def length_of_longest_substring(s):
    last, left, best = {}, 0, 0
    for right, c in enumerate(s):
        if c in last and last[c] >= left: left = last[c] + 1
        last[c] = right
        best = max(best, right - left + 1)
    return best`,
    },
  },
  {
    id: 'str3', topic: 'strings', title: 'Longest Palindromic Substring', difficulty: 'Medium',
    description: 'Find the longest palindromic substring.',
    approach: 'Expand around each center (2n-1 centers: n odd + n-1 even).',
    time: 'O(n²)', space: 'O(1)',
    solutions: {
      cpp: `int expand(string& s, int l, int r) {
    while (l >= 0 && r < s.size() && s[l] == s[r]) { l--; r++; }
    return r - l - 1;
}
string longestPalindrome(string s) {
    int start = 0, maxLen = 0;
    for (int i = 0; i < s.size(); i++) {
        int a = expand(s, i, i), b = expand(s, i, i + 1);
        int len = max(a, b);
        if (len > maxLen) { maxLen = len; start = i - (len - 1) / 2; }
    }
    return s.substr(start, maxLen);
}`,
      java: `private int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
    return r - l - 1;
}
public String longestPalindrome(String s) {
    int start = 0, maxLen = 0;
    for (int i = 0; i < s.length(); i++) {
        int a = expand(s, i, i), b = expand(s, i, i + 1);
        int len = Math.max(a, b);
        if (len > maxLen) { maxLen = len; start = i - (len - 1) / 2; }
    }
    return s.substring(start, start + maxLen);
}`,
      python: `def longest_palindromic_substring(s):
    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1; r += 1
        return r - l - 1
    start = max_len = 0
    for i in range(len(s)):
        a, b = expand(i, i), expand(i, i + 1)
        length = max(a, b)
        if length > max_len:
            max_len = length
            start = i - (length - 1) // 2
    return s[start:start + max_len]`,
    },
  },
  {
    id: 'str4', topic: 'strings', title: 'Reverse Words in a String', difficulty: 'Medium',
    description: 'Reverse the order of words in a string.',
    approach: 'Split by spaces, filter empties, join in reverse order.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `string reverseWords(string s) {
    istringstream iss(s);
    vector<string> words;
    string w;
    while (iss >> w) words.push_back(w);
    reverse(words.begin(), words.end());
    string res;
    for (int i = 0; i < words.size(); i++) {
        if (i) res += " ";
        res += words[i];
    }
    return res;
}`,
      java: `public String reverseWords(String s) {
    String[] parts = s.trim().split("\\\\s+");
    StringBuilder sb = new StringBuilder();
    for (int i = parts.length - 1; i >= 0; i--) {
        sb.append(parts[i]);
        if (i > 0) sb.append(" ");
    }
    return sb.toString();
}`,
      python: `def reverse_words(s):
    return ' '.join(s.split()[::-1])`,
    },
  },
  {
    id: 'str5', topic: 'strings', title: 'String to Integer (atoi)', difficulty: 'Medium',
    description: 'Convert a string to integer with overflow handling.',
    approach: 'Skip whitespace, read sign, parse digits with overflow clamping.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int myAtoi(string s) {
    int i = 0, n = s.size(), sign = 1;
    long result = 0;
    while (i < n && s[i] == ' ') i++;
    if (i < n && (s[i] == '+' || s[i] == '-')) { if (s[i] == '-') sign = -1; i++; }
    while (i < n && isdigit(s[i])) {
        result = result * 10 + (s[i] - '0');
        if (result * sign > INT_MAX) return INT_MAX;
        if (result * sign < INT_MIN) return INT_MIN;
        i++;
    }
    return (int)(result * sign);
}`,
      java: `public int myAtoi(String s) {
    int i = 0, n = s.length(), sign = 1;
    long result = 0;
    while (i < n && s.charAt(i) == ' ') i++;
    if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
        if (s.charAt(i) == '-') sign = -1;
        i++;
    }
    while (i < n && Character.isDigit(s.charAt(i))) {
        result = result * 10 + (s.charAt(i) - '0');
        if (result * sign > Integer.MAX_VALUE) return Integer.MAX_VALUE;
        if (result * sign < Integer.MIN_VALUE) return Integer.MIN_VALUE;
        i++;
    }
    return (int)(result * sign);
}`,
      python: `def my_atoi(s):
    i, n, sign = 0, len(s), 1
    while i < n and s[i] == ' ': i += 1
    if i < n and s[i] in '+-':
        if s[i] == '-': sign = -1
        i += 1
    result = 0
    while i < n and s[i].isdigit():
        result = result * 10 + int(s[i])
        if sign * result > 2**31 - 1: return 2**31 - 1
        if sign * result < -2**31: return -2**31
        i += 1
    return sign * result`,
    },
  },
  {
    id: 'str6', topic: 'strings', title: 'Longest Common Prefix', difficulty: 'Easy',
    description: 'Find the longest common prefix among an array of strings.',
    approach: 'Take first string as reference. For each character, check all strings match.',
    time: 'O(n · m)', space: 'O(1)',
    solutions: {
      cpp: `string longestCommonPrefix(vector<string>& strs) {
    if (strs.empty()) return "";
    for (int i = 0; i < strs[0].size(); i++) {
        char c = strs[0][i];
        for (int j = 1; j < strs.size(); j++)
            if (i >= strs[j].size() || strs[j][i] != c)
                return strs[0].substr(0, i);
    }
    return strs[0];
}`,
      java: `public String longestCommonPrefix(String[] strs) {
    if (strs.length == 0) return "";
    for (int i = 0; i < strs[0].length(); i++) {
        char c = strs[0].charAt(i);
        for (int j = 1; j < strs.length; j++)
            if (i >= strs[j].length() || strs[j].charAt(i) != c)
                return strs[0].substring(0, i);
    }
    return strs[0];
}`,
      python: `def longest_common_prefix(strs):
    if not strs: return ''
    for i, c in enumerate(strs[0]):
        for s in strs[1:]:
            if i >= len(s) or s[i] != c:
                return strs[0][:i]
    return strs[0]`,
    },
  },
  {
    id: 'str7', topic: 'strings', title: 'Zigzag Conversion', difficulty: 'Medium',
    description: 'Convert a string to zigzag pattern on given rows and read line by line.',
    approach: 'Track row direction (down/up). Append each char to its row. Concatenate rows.',
    time: 'O(n)', space: 'O(n)',
    solutions: {
      cpp: `string convert(string s, int numRows) {
    if (numRows == 1) return s;
    vector<string> rows(numRows);
    int row = 0, dir = 1;
    for (char c : s) {
        rows[row] += c;
        if (row == 0) dir = 1;
        else if (row == numRows - 1) dir = -1;
        row += dir;
    }
    string res;
    for (auto& r : rows) res += r;
    return res;
}`,
      java: `public String convert(String s, int numRows) {
    if (numRows == 1) return s;
    StringBuilder[] rows = new StringBuilder[numRows];
    for (int i = 0; i < numRows; i++) rows[i] = new StringBuilder();
    int row = 0, dir = 1;
    for (char c : s.toCharArray()) {
        rows[row].append(c);
        if (row == 0) dir = 1;
        else if (row == numRows - 1) dir = -1;
        row += dir;
    }
    StringBuilder res = new StringBuilder();
    for (var r : rows) res.append(r);
    return res.toString();
}`,
      python: `def convert(s, num_rows):
    if num_rows == 1: return s
    rows = [''] * num_rows
    row, direction = 0, 1
    for c in s:
        rows[row] += c
        if row == 0: direction = 1
        elif row == num_rows - 1: direction = -1
        row += direction
    return ''.join(rows)`,
    },
  },
  {
    id: 'str8', topic: 'strings', title: 'Palindromic Substrings', difficulty: 'Medium',
    description: 'Count the number of palindromic substrings.',
    approach: 'Expand around each center. Count each successful expansion.',
    time: 'O(n²)', space: 'O(1)',
    solutions: {
      cpp: `int countPalindromes(string s) {
    int count = 0;
    for (int i = 0; i < s.size(); i++) {
        for (int l = i, r = i; l >= 0 && r < s.size() && s[l] == s[r]; l--, r++) count++;
        for (int l = i, r = i + 1; l >= 0 && r < s.size() && s[l] == s[r]; l--, r++) count++;
    }
    return count;
}`,
      java: `public int countPalindromes(String s) {
    int count = 0;
    for (int i = 0; i < s.length(); i++) {
        for (int l = i, r = i; l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r); l--, r++) count++;
        for (int l = i, r = i + 1; l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r); l--, r++) count++;
    }
    return count;
}`,
      python: `def count_palindromes(s):
    count = 0
    for i in range(len(s)):
        for l, r in [(i, i), (i, i + 1)]:
            while l >= 0 and r < len(s) and s[l] == s[r]:
                count += 1
                l -= 1; r += 1
    return count`,
    },
  },
  {
    id: 'str9', topic: 'strings', title: 'Implement strStr (IndexOf)', difficulty: 'Easy',
    description: 'Find the index of the first occurrence of needle in haystack.',
    approach: 'Naive: check every position. Or use KMP for O(n+m).',
    time: 'O(n · m) naive', space: 'O(1)',
    solutions: {
      cpp: `int strStr(string haystack, string needle) {
    if (needle.empty()) return 0;
    int n = haystack.size(), m = needle.size();
    for (int i = 0; i + m <= n; i++) {
        bool ok = true;
        for (int j = 0; j < m; j++)
            if (haystack[i + j] != needle[j]) { ok = false; break; }
        if (ok) return i;
    }
    return -1;
}`,
      java: `public int strStr(String haystack, String needle) {
    if (needle.isEmpty()) return 0;
    int n = haystack.length(), m = needle.length();
    for (int i = 0; i + m <= n; i++) {
        if (haystack.substring(i, i + m).equals(needle)) return i;
    }
    return -1;
}`,
      python: `def str_str(haystack, needle):
    return haystack.find(needle)`,
    },
  },
  {
    id: 'str10', topic: 'strings', title: 'Valid Palindrome', difficulty: 'Easy',
    description: 'Check if a string is a palindrome, ignoring non-alphanumeric characters.',
    approach: 'Two pointers from both ends. Skip non-alphanumeric. Compare lowercase.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `bool isPalindrome(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum(s[l])) l++;
        while (l < r && !isalnum(s[r])) r--;
        if (tolower(s[l]) != tolower(s[r])) return false;
        l++; r--;
    }
    return true;
}`,
      java: `public boolean isPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
        while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
        if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
        l++; r--;
    }
    return true;
}`,
      python: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum(): l += 1
        while l < r and not s[r].isalnum(): r -= 1
        if s[l].lower() != s[r].lower(): return False
        l += 1; r -= 1
    return True`,
    },
  },

  // ═════════════════════════ RECURSION / BACKTRACKING (10) ═════════════════════════
  {
    id: 'r1', topic: 'recursion', title: 'Generate All Subsets', difficulty: 'Medium',
    description: 'Return all possible subsets of a distinct integer array.',
    approach: 'Backtracking: for each element choose take or skip. Every leaf is one subset.',
    time: 'O(n · 2ⁿ)', space: 'O(n)',
    solutions: {
      cpp: `void solve(vector<int>& a, int i, vector<int>& cur, vector<vector<int>>& res) {
    if (i == a.size()) { res.push_back(cur); return; }
    cur.push_back(a[i]);
    solve(a, i + 1, cur, res);
    cur.pop_back();
    solve(a, i + 1, cur, res);
}
vector<vector<int>> subsets(vector<int>& a) {
    vector<vector<int>> res; vector<int> cur;
    solve(a, 0, cur, res);
    return res;
}`,
      java: `private void solve(int[] a, int i, List<Integer> cur, List<List<Integer>> res) {
    if (i == a.length) { res.add(new ArrayList<>(cur)); return; }
    cur.add(a[i]);
    solve(a, i + 1, cur, res);
    cur.remove(cur.size() - 1);
    solve(a, i + 1, cur, res);
}
public List<List<Integer>> subsets(int[] a) {
    List<List<Integer>> res = new ArrayList<>();
    solve(a, 0, new ArrayList<>(), res);
    return res;
}`,
      python: `def subsets(a):
    res, cur = [], []
    def solve(i):
        if i == len(a):
            res.append(cur[:]); return
        cur.append(a[i])
        solve(i + 1)
        cur.pop()
        solve(i + 1)
    solve(0)
    return res`,
    },
  },
  {
    id: 'r2', topic: 'recursion', title: 'Generate Permutations', difficulty: 'Medium',
    description: 'Return all permutations of a distinct integer array.',
    approach: 'Backtracking: swap each element into the current position, recurse, swap back.',
    time: 'O(n · n!)', space: 'O(n)',
    solutions: {
      cpp: `void solve(vector<int>& a, int i, vector<vector<int>>& res) {
    if (i == a.size()) { res.push_back(a); return; }
    for (int j = i; j < a.size(); j++) {
        swap(a[i], a[j]);
        solve(a, i + 1, res);
        swap(a[i], a[j]);
    }
}
vector<vector<int>> permute(vector<int>& a) {
    vector<vector<int>> res;
    solve(a, 0, res);
    return res;
}`,
      java: `private void solve(int[] a, int i, List<List<Integer>> res) {
    if (i == a.length) {
        List<Integer> cur = new ArrayList<>();
        for (int x : a) cur.add(x);
        res.add(cur); return;
    }
    for (int j = i; j < a.length; j++) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
        solve(a, i + 1, res);
        t = a[i]; a[i] = a[j]; a[j] = t;
    }
}
public List<List<Integer>> permute(int[] a) {
    List<List<Integer>> res = new ArrayList<>();
    solve(a, 0, res);
    return res;
}`,
      python: `def permute(a):
    res = []
    def solve(i):
        if i == len(a):
            res.append(a[:]); return
        for j in range(i, len(a)):
            a[i], a[j] = a[j], a[i]
            solve(i + 1)
            a[i], a[j] = a[j], a[i]
    solve(0)
    return res`,
    },
  },
  {
    id: 'r3', topic: 'recursion', title: 'Combination Sum', difficulty: 'Medium',
    description: 'Find all unique combinations that sum to target (reuse allowed).',
    approach: 'Backtracking with start index. Recurse on same index to allow reuse, skip smaller to avoid dupes.',
    time: 'O(n^(t/m))', space: 'O(t/m)',
    solutions: {
      cpp: `void solve(vector<int>& c, int start, int target, vector<int>& cur, vector<vector<int>>& res) {
    if (target == 0) { res.push_back(cur); return; }
    for (int i = start; i < c.size(); i++) {
        if (c[i] > target) break;
        cur.push_back(c[i]);
        solve(c, i, target - c[i], cur, res);
        cur.pop_back();
    }
}
vector<vector<int>> combinationSum(vector<int>& c, int target) {
    sort(c.begin(), c.end());
    vector<vector<int>> res; vector<int> cur;
    solve(c, 0, target, cur, res);
    return res;
}`,
      java: `private void solve(int[] c, int start, int target, List<Integer> cur, List<List<Integer>> res) {
    if (target == 0) { res.add(new ArrayList<>(cur)); return; }
    for (int i = start; i < c.length; i++) {
        if (c[i] > target) break;
        cur.add(c[i]);
        solve(c, i, target - c[i], cur, res);
        cur.remove(cur.size() - 1);
    }
}
public List<List<Integer>> combinationSum(int[] c, int target) {
    Arrays.sort(c);
    List<List<Integer>> res = new ArrayList<>();
    solve(c, 0, target, new ArrayList<>(), res);
    return res;
}`,
      python: `def combination_sum(c, target):
    c.sort()
    res, cur = [], []
    def solve(start, remaining):
        if remaining == 0:
            res.append(cur[:]); return
        for i in range(start, len(c)):
            if c[i] > remaining: break
            cur.append(c[i])
            solve(i, remaining - c[i])
            cur.pop()
    solve(0, target)
    return res`,
    },
  },
  {
    id: 'r4', topic: 'recursion', title: 'N-Queens', difficulty: 'Hard',
    description: 'Place N queens on an N×N board so none attack each other.',
    approach: 'Backtrack row by row. Track columns, diagonals (r+c), anti-diagonals (r-c) in sets.',
    time: 'O(n!)', space: 'O(n)',
    solutions: {
      cpp: `void solve(int row, int n, vector<int>& cols, unordered_set<int>& d1, unordered_set<int>& d2, vector<vector<string>>& res) {
    if (row == n) {
        vector<string> board(n, string(n, '.'));
        for (int r = 0; r < n; r++) board[r][cols[r]] = 'Q';
        res.push_back(board); return;
    }
    for (int c = 0; c < n; c++) {
        if (find(cols.begin(), cols.end(), c) != cols.end() || d1.count(row + c) || d2.count(row - c)) continue;
        cols[row] = c; d1.insert(row + c); d2.insert(row - c);
        solve(row + 1, n, cols, d1, d2, res);
        d1.erase(row + c); d2.erase(row - c);
    }
}
vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> res;
    vector<int> cols(n);
    unordered_set<int> d1, d2;
    solve(0, n, cols, d1, d2, res);
    return res;
}`,
      java: `private void solve(int row, int n, int[] cols, Set<Integer> d1, Set<Integer> d2, List<List<String>> res) {
    if (row == n) {
        List<String> board = new ArrayList<>();
        for (int r = 0; r < n; r++) {
            char[] line = new char[n];
            Arrays.fill(line, '.');
            line[cols[r]] = 'Q';
            board.add(new String(line));
        }
        res.add(board); return;
    }
    for (int c = 0; c < n; c++) {
        if (d1.contains(row + c) || d2.contains(row - c)) continue;
        cols[row] = c;
        d1.add(row + c); d2.add(row - c);
        solve(row + 1, n, cols, d1, d2, res);
        d1.remove(row + c); d2.remove(row - c);
    }
}
public List<List<String>> solveNQueens(int n) {
    List<List<String>> res = new ArrayList<>();
    solve(0, n, new int[n], new HashSet<>(), new HashSet<>(), res);
    return res;
}`,
      python: `def solve_n_queens(n):
    res = []
    def solve(row, cols, d1, d2, board):
        if row == n:
            res.append([''.join(r) for r in board]); return
        for c in range(n):
            if c in cols or (row + c) in d1 or (row - c) in d2: continue
            board[row][c] = 'Q'
            solve(row + 1, cols | {c}, d1 | {row + c}, d2 | {row - c}, board)
            board[row][c] = '.'
    solve(0, set(), set(), set(), [['.'] * n for _ in range(n)])
    return res`,
    },
  },
  {
    id: 'r5', topic: 'recursion', title: 'Word Search', difficulty: 'Medium',
    description: 'Check if a word exists in a 2D grid (adjacent cells, no reuse).',
    approach: 'DFS from each cell. Mark visited, explore 4 directions, unmark on backtrack.',
    time: 'O(m·n·4^k)', space: 'O(k)',
    solutions: {
      cpp: `bool dfs(vector<vector<char>>& g, string& w, int i, int r, int c) {
    if (i == w.size()) return true;
    if (r < 0 || c < 0 || r >= g.size() || c >= g[0].size() || g[r][c] != w[i]) return false;
    char t = g[r][c]; g[r][c] = '#';
    bool found = dfs(g, w, i + 1, r+1, c) || dfs(g, w, i + 1, r-1, c) ||
                 dfs(g, w, i + 1, r, c+1) || dfs(g, w, i + 1, r, c-1);
    g[r][c] = t;
    return found;
}
bool exist(vector<vector<char>>& g, string w) {
    for (int r = 0; r < g.size(); r++)
        for (int c = 0; c < g[0].size(); c++)
            if (dfs(g, w, 0, r, c)) return true;
    return false;
}`,
      java: `private boolean dfs(char[][] g, String w, int i, int r, int c) {
    if (i == w.length()) return true;
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != w.charAt(i)) return false;
    char t = g[r][c]; g[r][c] = '#';
    boolean found = dfs(g, w, i+1, r+1, c) || dfs(g, w, i+1, r-1, c) ||
                    dfs(g, w, i+1, r, c+1) || dfs(g, w, i+1, r, c-1);
    g[r][c] = t;
    return found;
}
public boolean exist(char[][] g, String w) {
    for (int r = 0; r < g.length; r++)
        for (int c = 0; c < g[0].length; c++)
            if (dfs(g, w, 0, r, c)) return true;
    return false;
}`,
      python: `def exist(g, w):
    def dfs(i, r, c):
        if i == len(w): return True
        if r < 0 or c < 0 or r >= len(g) or c >= len(g[0]) or g[r][c] != w[i]: return False
        t = g[r][c]; g[r][c] = '#'
        found = (dfs(i+1, r+1, c) or dfs(i+1, r-1, c) or
                 dfs(i+1, r, c+1) or dfs(i+1, r, c-1))
        g[r][c] = t
        return found
    for r in range(len(g)):
        for c in range(len(g[0])):
            if dfs(0, r, c): return True
    return False`,
    },
  },
  {
    id: 'r6', topic: 'recursion', title: 'Generate Parentheses', difficulty: 'Medium',
    description: 'Generate all well-formed parentheses strings with n pairs.',
    approach: 'Backtrack: add "(" while open < n, add ")" while close < open.',
    time: 'O(4ⁿ/√n)', space: 'O(n)',
    solutions: {
      cpp: `void solve(int open, int close, int n, string& cur, vector<string>& res) {
    if (cur.size() == 2 * n) { res.push_back(cur); return; }
    if (open < n) { cur.push_back('('); solve(open+1, close, n, cur, res); cur.pop_back(); }
    if (close < open) { cur.push_back(')'); solve(open, close+1, n, cur, res); cur.pop_back(); }
}
vector<string> generateParenthesis(int n) {
    vector<string> res; string cur;
    solve(0, 0, n, cur, res);
    return res;
}`,
      java: `private void solve(int open, int close, int n, StringBuilder cur, List<String> res) {
    if (cur.length() == 2 * n) { res.add(cur.toString()); return; }
    if (open < n) { cur.append('('); solve(open+1, close, n, cur, res); cur.deleteCharAt(cur.length()-1); }
    if (close < open) { cur.append(')'); solve(open, close+1, n, cur, res); cur.deleteCharAt(cur.length()-1); }
}
public List<String> generateParenthesis(int n) {
    List<String> res = new ArrayList<>();
    solve(0, 0, n, new StringBuilder(), res);
    return res;
}`,
      python: `def generate_parenthesis(n):
    res = []
    def solve(cur, open_, close):
        if len(cur) == 2 * n:
            res.append(cur); return
        if open_ < n: solve(cur + '(', open_ + 1, close)
        if close < open_: solve(cur + ')', open_, close + 1)
    solve('', 0, 0)
    return res`,
    },
  },
  {
    id: 'r7', topic: 'recursion', title: 'Letter Combinations of Phone Number', difficulty: 'Medium',
    description: 'Return all letter combinations for a phone number digit string.',
    approach: 'Backtrack: for each digit, try every mapped letter.',
    time: 'O(4ⁿ · n)', space: 'O(n)',
    solutions: {
      cpp: `void solve(string& d, int i, string& cur, vector<string>& res, vector<string>& m) {
    if (i == d.size()) { res.push_back(cur); return; }
    for (char c : m[d[i] - '0']) {
        cur.push_back(c);
        solve(d, i + 1, cur, res, m);
        cur.pop_back();
    }
}
vector<string> letterCombinations(string d) {
    if (d.empty()) return {};
    vector<string> m = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    vector<string> res; string cur;
    solve(d, 0, cur, res, m);
    return res;
}`,
      java: `private static final String[] M = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
private void solve(String d, int i, StringBuilder cur, List<String> res) {
    if (i == d.length()) { res.add(cur.toString()); return; }
    for (char c : M[d.charAt(i) - '0'].toCharArray()) {
        cur.append(c);
        solve(d, i + 1, cur, res);
        cur.deleteCharAt(cur.length() - 1);
    }
}
public List<String> letterCombinations(String d) {
    List<String> res = new ArrayList<>();
    if (d.isEmpty()) return res;
    solve(d, 0, new StringBuilder(), res);
    return res;
}`,
      python: `def letter_combinations(d):
    if not d: return []
    m = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
         '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    res = []
    def solve(i, cur):
        if i == len(d):
            res.append(cur); return
        for c in m[d[i]]:
            solve(i + 1, cur + c)
    solve(0, '')
    return res`,
    },
  },
  {
    id: 'r8', topic: 'recursion', title: 'Palindrome Partitioning', difficulty: 'Medium',
    description: 'Partition a string so every part is a palindrome.',
    approach: 'Backtrack: try every prefix; if palindrome, recurse on rest.',
    time: 'O(n · 2ⁿ)', space: 'O(n)',
    solutions: {
      cpp: `bool isPalin(string& s, int l, int r) {
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
}
void solve(string& s, int start, vector<string>& cur, vector<vector<string>>& res) {
    if (start == s.size()) { res.push_back(cur); return; }
    for (int end = start; end < s.size(); end++) {
        if (isPalin(s, start, end)) {
            cur.push_back(s.substr(start, end - start + 1));
            solve(s, end + 1, cur, res);
            cur.pop_back();
        }
    }
}
vector<vector<string>> partition(string s) {
    vector<vector<string>> res; vector<string> cur;
    solve(s, 0, cur, res);
    return res;
}`,
      java: `private boolean isPalin(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}
private void solve(String s, int start, List<String> cur, List<List<String>> res) {
    if (start == s.length()) { res.add(new ArrayList<>(cur)); return; }
    for (int end = start; end < s.length(); end++) {
        if (isPalin(s, start, end)) {
            cur.add(s.substring(start, end + 1));
            solve(s, end + 1, cur, res);
            cur.remove(cur.size() - 1);
        }
    }
}
public List<List<String>> partition(String s) {
    List<List<String>> res = new ArrayList<>();
    solve(s, 0, new ArrayList<>(), res);
    return res;
}`,
      python: `def partition(s):
    def is_palin(sub): return sub == sub[::-1]
    res = []
    def solve(start, cur):
        if start == len(s):
            res.append(cur[:]); return
        for end in range(start, len(s)):
            sub = s[start:end+1]
            if is_palin(sub):
                cur.append(sub)
                solve(end + 1, cur)
                cur.pop()
    solve(0, [])
    return res`,
    },
  },
  {
    id: 'r9', topic: 'recursion', title: 'Rat in a Maze', difficulty: 'Medium',
    description: 'Find all paths from top-left to bottom-right in a binary maze.',
    approach: 'DFS with visited tracking. Explore 4 directions; mark/unmark on backtrack.',
    time: 'O(4^(m·n))', space: 'O(m·n)',
    solutions: {
      cpp: `void dfs(vector<vector<int>>& m, int r, int c, string path, vector<string>& res) {
    int n = m.size();
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] != 1) return;
    if (r == n-1 && c == n-1) { res.push_back(path); return; }
    m[r][c] = 0;
    dfs(m, r+1, c, path + "D", res);
    dfs(m, r-1, c, path + "U", res);
    dfs(m, r, c+1, path + "R", res);
    dfs(m, r, c-1, path + "L", res);
    m[r][c] = 1;
}
vector<string> findPaths(vector<vector<int>>& m) {
    vector<string> res;
    if (!m.empty() && m[0][0] == 1) dfs(m, 0, 0, "", res);
    return res;
}`,
      java: `private void dfs(int[][] m, int r, int c, String path, List<String> res) {
    int n = m.length;
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] != 1) return;
    if (r == n-1 && c == n-1) { res.add(path); return; }
    m[r][c] = 0;
    dfs(m, r+1, c, path + "D", res);
    dfs(m, r-1, c, path + "U", res);
    dfs(m, r, c+1, path + "R", res);
    dfs(m, r, c-1, path + "L", res);
    m[r][c] = 1;
}
public List<String> findPaths(int[][] m) {
    List<String> res = new ArrayList<>();
    if (m.length > 0 && m[0][0] == 1) dfs(m, 0, 0, "", res);
    return res;
}`,
      python: `def find_paths(m):
    n = len(m)
    res = []
    def dfs(r, c, path):
        if r < 0 or c < 0 or r >= n or c >= n or m[r][c] != 1: return
        if r == n - 1 and c == n - 1:
            res.append(path); return
        m[r][c] = 0
        for dr, dc, d in [(1, 0, 'D'), (-1, 0, 'U'), (0, 1, 'R'), (0, -1, 'L')]:
            dfs(r + dr, c + dc, path + d)
        m[r][c] = 1
    if m and m[0][0] == 1: dfs(0, 0, '')
    return res`,
    },
  },
  {
    id: 'r10', topic: 'recursion', title: 'Sudoku Solver', difficulty: 'Hard',
    description: 'Solve a Sudoku board in-place.',
    approach: 'For each empty cell, try digits 1-9. Check row/col/box validity. Backtrack on failure.',
    time: 'O(9^(empty))', space: 'O(1)',
    solutions: {
      cpp: `bool valid(vector<vector<char>>& b, int r, int c, char d) {
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == d || b[i][c] == d) return false;
        if (b[3*(r/3) + i/3][3*(c/3) + i%3] == d) return false;
    }
    return true;
}
bool solve(vector<vector<char>>& b) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r][c] == '.') {
                for (char d = '1'; d <= '9'; d++) {
                    if (valid(b, r, c, d)) {
                        b[r][c] = d;
                        if (solve(b)) return true;
                        b[r][c] = '.';
                    }
                }
                return false;
            }
    return true;
}`,
      java: `private boolean valid(char[][] b, int r, int c, char d) {
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == d || b[i][c] == d) return false;
        if (b[3*(r/3) + i/3][3*(c/3) + i%3] == d) return false;
    }
    return true;
}
public boolean solve(char[][] b) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r][c] == '.') {
                for (char d = '1'; d <= '9'; d++) {
                    if (valid(b, r, c, d)) {
                        b[r][c] = d;
                        if (solve(b)) return true;
                        b[r][c] = '.';
                    }
                }
                return false;
            }
    return true;
}`,
      python: `def solve_sudoku(board):
    def valid(r, c, d):
        for i in range(9):
            if board[r][i] == d or board[i][c] == d: return False
            if board[3*(r//3) + i//3][3*(c//3) + i%3] == d: return False
        return True
    def solve():
        for r in range(9):
            for c in range(9):
                if board[r][c] == '.':
                    for d in '123456789':
                        if valid(r, c, d):
                            board[r][c] = d
                            if solve(): return True
                            board[r][c] = '.'
                    return False
        return True
    solve()`,
    },
  },

  // ═════════════════════════ GRAPHS (10) ═════════════════════════
  {
    id: 'g1', topic: 'graphs', title: 'Number of Islands', difficulty: 'Medium',
    description: 'Count islands in a grid of "1" (land) and "0" (water).',
    approach: 'Scan grid. On each unvisited "1", DFS to sink entire island; count++.',
    time: 'O(m·n)', space: 'O(m·n)',
    solutions: {
      cpp: `void dfs(vector<vector<char>>& g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.size() || c >= g[0].size() || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);
}
int numIslands(vector<vector<char>>& g) {
    int count = 0;
    for (int r = 0; r < g.size(); r++)
        for (int c = 0; c < g[0].size(); c++)
            if (g[r][c] == '1') { count++; dfs(g, r, c); }
    return count;
}`,
      java: `private void dfs(char[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);
}
public int numIslands(char[][] g) {
    int count = 0;
    for (int r = 0; r < g.length; r++)
        for (int c = 0; c < g[0].length; c++)
            if (g[r][c] == '1') { count++; dfs(g, r, c); }
    return count;
}`,
      python: `def num_islands(g):
    if not g: return 0
    rows, cols = len(g), len(g[0])
    def dfs(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or g[r][c] != '1': return
        g[r][c] = '0'
        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
    },
  },
  {
    id: 'g2', topic: 'graphs', title: 'BFS Traversal', difficulty: 'Easy',
    description: 'Breadth-first traversal of a graph from a source.',
    approach: 'Queue + visited set. Visit neighbors level by level.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `void bfs(int src, vector<vector<int>>& adj) {
    vector<bool> vis(adj.size(), false);
    queue<int> q; q.push(src); vis[src] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u])
            if (!vis[v]) { vis[v] = true; q.push(v); }
    }
}`,
      java: `public void bfs(int src, List<List<Integer>> adj) {
    boolean[] vis = new boolean[adj.size()];
    Queue<Integer> q = new LinkedList<>();
    q.add(src); vis[src] = true;
    while (!q.isEmpty()) {
        int u = q.poll();
        System.out.print(u + " ");
        for (int v : adj.get(u))
            if (!vis[v]) { vis[v] = true; q.add(v); }
    }
}`,
      python: `from collections import deque
def bfs(src, adj):
    vis = {src}
    q = deque([src])
    while q:
        u = q.popleft()
        print(u, end=' ')
        for v in adj[u]:
            if v not in vis:
                vis.add(v)
                q.append(v)`,
    },
  },
  {
    id: 'g3', topic: 'graphs', title: 'DFS Traversal', difficulty: 'Easy',
    description: 'Depth-first traversal of a graph.',
    approach: 'Recursion (or stack) with visited set. Go deep, backtrack.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    cout << u << " ";
    for (int v : adj[u])
        if (!vis[v]) dfs(v, adj, vis);
}`,
      java: `public void dfs(int u, List<List<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    System.out.print(u + " ");
    for (int v : adj.get(u))
        if (!vis[v]) dfs(v, adj, vis);
}`,
      python: `def dfs(u, adj, vis=None):
    if vis is None: vis = set()
    vis.add(u)
    print(u, end=' ')
    for v in adj[u]:
        if v not in vis: dfs(v, adj, vis)`,
    },
  },
  {
    id: 'g4', topic: 'graphs', title: 'Detect Cycle in Directed Graph', difficulty: 'Medium',
    description: 'Return true if a directed graph contains a cycle.',
    approach: 'DFS with 3 states: unvisited, in-progress, done. Cycle if we revisit an in-progress node.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `bool dfs(int u, vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && dfs(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}
bool hasCycle(vector<vector<int>>& adj) {
    vector<int> state(adj.size(), 0);
    for (int i = 0; i < adj.size(); i++)
        if (state[i] == 0 && dfs(i, adj, state)) return true;
    return false;
}`,
      java: `private boolean dfs(int u, List<List<Integer>> adj, int[] state) {
    state[u] = 1;
    for (int v : adj.get(u)) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && dfs(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}
public boolean hasCycle(List<List<Integer>> adj) {
    int[] state = new int[adj.size()];
    for (int i = 0; i < adj.size(); i++)
        if (state[i] == 0 && dfs(i, adj, state)) return true;
    return false;
}`,
      python: `def has_cycle(adj):
    state = [0] * len(adj)
    def dfs(u):
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1: return True
            if state[v] == 0 and dfs(v): return True
        state[u] = 2
        return False
    for i in range(len(adj)):
        if state[i] == 0 and dfs(i): return True
    return False`,
    },
  },
  {
    id: 'g5', topic: 'graphs', title: 'Topological Sort (Kahn\'s)', difficulty: 'Medium',
    description: 'Order tasks so every dependency comes first.',
    approach: 'BFS: track in-degrees. Start with zero in-degree nodes, decrement neighbors.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `vector<int> topoSort(vector<vector<int>>& adj) {
    int n = adj.size();
    vector<int> indeg(n, 0);
    for (int u = 0; u < n; u++)
        for (int v : adj[u]) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    vector<int> res;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        res.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return res;
}`,
      java: `public int[] topoSort(List<List<Integer>> adj) {
    int n = adj.size();
    int[] indeg = new int[n];
    for (int u = 0; u < n; u++)
        for (int v : adj.get(u)) indeg[v]++;
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
    int[] res = new int[n]; int idx = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        res[idx++] = u;
        for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
    }
    return res;
}`,
      python: `from collections import deque
def topo_sort(adj):
    n = len(adj)
    indeg = [0] * n
    for u in range(n):
        for v in adj[u]: indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    res = []
    while q:
        u = q.popleft()
        res.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return res`,
    },
  },
  {
    id: 'g6', topic: 'graphs', title: 'Dijkstra\'s Algorithm', difficulty: 'Medium',
    description: 'Find shortest paths from a source in a weighted graph (no negative edges).',
    approach: 'Min-heap by distance. Relax edges: if dist[u] + w < dist[v], update.',
    time: 'O((V + E) log V)', space: 'O(V)',
    solutions: {
      cpp: `vector<int> dijkstra(vector<vector<pair<int,int>>>& adj, int src) {
    int n = adj.size();
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }
    }
    return dist;
}`,
      java: `public int[] dijkstra(List<List<int[]>> adj, int src) {
    int n = adj.size();
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    dist[src] = 0; pq.offer(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue;
        for (int[] edge : adj.get(u)) {
            int v = edge[0], w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    return dist;
}`,
      python: `import heapq
def dijkstra(adj, src):
    n = len(adj)
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
    },
  },
  {
    id: 'g7', topic: 'graphs', title: 'Bellman-Ford', difficulty: 'Medium',
    description: 'Shortest paths from source, handles negative edges and detects negative cycles.',
    approach: 'Relax all edges V-1 times. If relaxation still possible on Vth pass, negative cycle exists.',
    time: 'O(V · E)', space: 'O(V)',
    solutions: {
      cpp: `vector<int> bellmanFord(int n, vector<vector<int>>& edges, int src) {
    vector<int> dist(n, INT_MAX);
    dist[src] = 0;
    for (int i = 0; i < n - 1; i++)
        for (auto& e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != INT_MAX && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
        }
    return dist;
}`,
      java: `public int[] bellmanFord(int n, int[][] edges, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    for (int i = 0; i < n - 1; i++)
        for (int[] e : edges)
            if (dist[e[0]] != Integer.MAX_VALUE && dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    return dist;
}`,
      python: `def bellman_ford(n, edges, src):
    dist = [float('inf')] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist`,
    },
  },
  {
    id: 'g8', topic: 'graphs', title: 'Floyd-Warshall', difficulty: 'Medium',
    description: 'All-pairs shortest paths.',
    approach: 'For each intermediate k, try improving dist[i][j] via k.',
    time: 'O(V³)', space: 'O(V²)',
    solutions: {
      cpp: `void floydWarshall(vector<vector<int>>& dist) {
    int n = dist.size();
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][k] != INT_MAX && dist[k][j] != INT_MAX)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}`,
      java: `public void floydWarshall(int[][] dist) {
    int n = dist.length;
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][k] != Integer.MAX_VALUE && dist[k][j] != Integer.MAX_VALUE)
                    dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
}`,
      python: `def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`,
    },
  },
  {
    id: 'g9', topic: 'graphs', title: 'Clone Graph', difficulty: 'Medium',
    description: 'Deep copy an undirected graph.',
    approach: 'DFS/BFS with a hash map oldNode → newNode. Visit neighbors recursively.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `Node* clone(Node* node, unordered_map<Node*, Node*>& mp) {
    if (!node) return NULL;
    if (mp.count(node)) return mp[node];
    Node* copy = new Node(node->val);
    mp[node] = copy;
    for (Node* n : node->neighbors)
        copy->neighbors.push_back(clone(n, mp));
    return copy;
}
Node* cloneGraph(Node* node) {
    unordered_map<Node*, Node*> mp;
    return clone(node, mp);
}`,
      java: `private Node clone(Node node, Map<Node, Node> mp) {
    if (node == null) return null;
    if (mp.containsKey(node)) return mp.get(node);
    Node copy = new Node(node.val);
    mp.put(node, copy);
    for (Node n : node.neighbors) copy.neighbors.add(clone(n, mp));
    return copy;
}
public Node cloneGraph(Node node) { return clone(node, new HashMap<>()); }`,
      python: `def clone_graph(node):
    if not node: return None
    mp = {}
    def dfs(n):
        if n in mp: return mp[n]
        copy = Node(n.val)
        mp[n] = copy
        for neighbor in n.neighbors:
            copy.neighbors.append(dfs(neighbor))
        return copy
    return dfs(node)`,
    },
  },
  {
    id: 'g10', topic: 'graphs', title: 'Course Schedule (Cycle Check)', difficulty: 'Medium',
    description: 'Check if all courses can be finished given prerequisites.',
    approach: 'Topological sort. If we can process all nodes (no cycle), return true.',
    time: 'O(V + E)', space: 'O(V)',
    solutions: {
      cpp: `bool canFinish(int n, vector<vector<int>>& prereq) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0);
    for (auto& p : prereq) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    int count = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop(); count++;
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return count == n;
}`,
      java: `public boolean canFinish(int n, int[][] prereq) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    int[] indeg = new int[n];
    for (int[] p : prereq) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
    int count = 0;
    while (!q.isEmpty()) {
        int u = q.poll(); count++;
        for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
    }
    return count == n;
}`,
      python: `from collections import deque
def can_finish(n, prereq):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for a, b in prereq:
        adj[b].append(a); indeg[a] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    count = 0
    while q:
        u = q.popleft(); count += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return count == n`,
    },
  },

  // ═════════════════════════ DYNAMIC PROGRAMMING (10) ═════════════════════════
  {
    id: 'd1', topic: 'dp', title: 'Climbing Stairs', difficulty: 'Easy',
    description: 'You can climb 1 or 2 steps. How many ways to reach step n?',
    approach: 'ways(n) = ways(n-1) + ways(n-2). Fibonacci, keep last two values.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}`,
      java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}`,
      python: `def climb_stairs(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    },
  },
  {
    id: 'd2', topic: 'dp', title: 'Coin Change', difficulty: 'Medium',
    description: 'Fewest coins to make an amount, or -1 if impossible.',
    approach: 'dp[x] = min coins for amount x. For each coin: dp[x] = min(dp[x], dp[x-coin]+1).',
    time: 'O(amount · coins)', space: 'O(amount)',
    solutions: {
      cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int c : coins)
            if (c <= x) dp[x] = min(dp[x], dp[x - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      java: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int c : coins)
            if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      python: `def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x: dp[x] = min(dp[x], dp[x - c] + 1)
    return -1 if dp[amount] > amount else dp[amount]`,
    },
  },
  {
    id: 'd3', topic: 'dp', title: 'Longest Common Subsequence', difficulty: 'Medium',
    description: 'Length of longest subsequence common to two strings.',
    approach: 'dp[i][j] = LCS of first i chars of a and first j of b. Match → diagonal+1, else max(up,left).',
    time: 'O(n · m)', space: 'O(n · m)',
    solutions: {
      cpp: `int lcs(string a, string b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            dp[i][j] = (a[i-1] == b[j-1]) ? dp[i-1][j-1] + 1 : max(dp[i-1][j], dp[i][j-1]);
    return dp[n][m];
}`,
      java: `public int lcs(String a, String b) {
    int n = a.length(), m = b.length();
    int[][] dp = new int[n + 1][m + 1];
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            dp[i][j] = (a.charAt(i-1) == b.charAt(j-1)) ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
    return dp[n][m];
}`,
      python: `def lcs(a, b):
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1
            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[n][m]`,
    },
  },
  {
    id: 'd4', topic: 'dp', title: 'Longest Increasing Subsequence', difficulty: 'Medium',
    description: 'Length of longest strictly increasing subsequence.',
    approach: 'dp[i] = length ending at i = max(dp[j]+1 for j < i with a[j] < a[i]).',
    time: 'O(n²)', space: 'O(n)',
    solutions: {
      cpp: `int lengthOfLIS(vector<int>& a) {
    int n = a.size(); vector<int> dp(n, 1);
    int best = 1;
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++)
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        best = max(best, dp[i]);
    }
    return best;
}`,
      java: `public int lengthOfLIS(int[] a) {
    int n = a.length, best = 1;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++)
            if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
        best = Math.max(best, dp[i]);
    }
    return best;
}`,
      python: `def length_of_lis(a):
    if not a: return 0
    dp = [1] * len(a)
    for i in range(1, len(a)):
        for j in range(i):
            if a[j] < a[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    },
  },
  {
    id: 'd5', topic: 'dp', title: '0/1 Knapsack', difficulty: 'Medium',
    description: 'Max value in knapsack of given capacity. Each item at most once.',
    approach: 'dp[w] = best value with weight w. Iterate items, then w from W down to weight.',
    time: 'O(n · W)', space: 'O(W)',
    solutions: {
      cpp: `int knapsack(vector<int>& wt, vector<int>& val, int W) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < wt.size(); i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
      java: `public int knapsack(int[] wt, int[] val, int W) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < wt.length; i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
      python: `def knapsack(wt, val, W):
    dp = [0] * (W + 1)
    for i in range(len(wt)):
        for w in range(W, wt[i] - 1, -1):
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]])
    return dp[W]`,
    },
  },
  {
    id: 'd6', topic: 'dp', title: 'Edit Distance', difficulty: 'Medium',
    description: 'Minimum insertions/deletions/replacements to convert word1 to word2.',
    approach: 'dp[i][j] = min edits for a[0:i] to b[0:j]. Match → diagonal, else 1 + min(3 neighbors).',
    time: 'O(n · m)', space: 'O(n · m)',
    solutions: {
      cpp: `int minDistance(string a, string b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1));
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            dp[i][j] = (a[i-1] == b[j-1])
                ? dp[i-1][j-1]
                : 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
    return dp[n][m];
}`,
      java: `public int minDistance(String a, String b) {
    int n = a.length(), m = b.length();
    int[][] dp = new int[n + 1][m + 1];
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            dp[i][j] = (a.charAt(i-1) == b.charAt(j-1))
                ? dp[i-1][j-1]
                : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
    return dp[n][m];
}`,
      python: `def min_distance(a, b):
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): dp[i][0] = i
    for j in range(m + 1): dp[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]
            else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[n][m]`,
    },
  },
  {
    id: 'd7', topic: 'dp', title: 'House Robber', difficulty: 'Medium',
    description: 'Max sum from non-adjacent elements.',
    approach: 'dp[i] = max(dp[i-1], dp[i-2] + a[i]). Keep last two values for O(1) space.',
    time: 'O(n)', space: 'O(1)',
    solutions: {
      cpp: `int rob(vector<int>& a) {
    int prev = 0, cur = 0;
    for (int x : a) { int t = max(cur, prev + x); prev = cur; cur = t; }
    return cur;
}`,
      java: `public int rob(int[] a) {
    int prev = 0, cur = 0;
    for (int x : a) { int t = Math.max(cur, prev + x); prev = cur; cur = t; }
    return cur;
}`,
      python: `def rob(a):
    prev = cur = 0
    for x in a:
        prev, cur = cur, max(cur, prev + x)
    return cur`,
    },
  },
  {
    id: 'd8', topic: 'dp', title: 'Unique Paths', difficulty: 'Medium',
    description: 'Count paths from top-left to bottom-right in m×n grid (right/down only).',
    approach: 'dp[i][j] = dp[i-1][j] + dp[i][j-1]. First row/column are 1.',
    time: 'O(m·n)', space: 'O(m·n)',
    solutions: {
      cpp: `int uniquePaths(int m, int n) {
    vector<vector<int>> dp(m, vector<int>(n, 1));
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            dp[i][j] = dp[i-1][j] + dp[i][j-1];
    return dp[m-1][n-1];
}`,
      java: `public int uniquePaths(int m, int n) {
    int[][] dp = new int[m][n];
    for (int i = 0; i < m; i++) dp[i][0] = 1;
    for (int j = 0; j < n; j++) dp[0][j] = 1;
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            dp[i][j] = dp[i-1][j] + dp[i][j-1];
    return dp[m-1][n-1];
}`,
      python: `def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i-1][j] + dp[i][j-1]
    return dp[m-1][n-1]`,
    },
  },
  {
    id: 'd9', topic: 'dp', title: 'Longest Palindromic Subsequence', difficulty: 'Medium',
    description: 'Length of longest palindromic subsequence.',
    approach: 'dp[i][j] = LPS length in s[i..j]. Match → dp[i+1][j-1]+2, else max(dp[i+1][j], dp[i][j-1]).',
    time: 'O(n²)', space: 'O(n²)',
    solutions: {
      cpp: `int longestPalindromeSubseq(string s) {
    int n = s.size();
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++)
            dp[i][j] = (s[i] == s[j]) ? dp[i+1][j-1] + 2 : max(dp[i+1][j], dp[i][j-1]);
    }
    return n ? dp[0][n-1] : 0;
}`,
      java: `public int longestPalindromeSubseq(String s) {
    int n = s.length();
    int[][] dp = new int[n][n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++)
            dp[i][j] = (s.charAt(i) == s.charAt(j)) ? dp[i+1][j-1] + 2 : Math.max(dp[i+1][j], dp[i][j-1]);
    }
    return n > 0 ? dp[0][n-1] : 0;
}`,
      python: `def longest_palindrome_subseq(s):
    n = len(s)
    if n == 0: return 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]: dp[i][j] = dp[i+1][j-1] + 2
            else: dp[i][j] = max(dp[i+1][j], dp[i][j-1])
    return dp[0][n-1]`,
    },
  },
  {
    id: 'd10', topic: 'dp', title: 'Partition Equal Subset Sum', difficulty: 'Medium',
    description: 'Check if array can be split into two subsets with equal sum.',
    approach: 'If sum odd → false. Else subset-sum DP: can we reach sum/2?',
    time: 'O(n · sum)', space: 'O(sum)',
    solutions: {
      cpp: `bool canPartition(vector<int>& a) {
    int total = 0;
    for (int x : a) total += x;
    if (total % 2) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : a)
        for (int w = target; w >= x; w--)
            dp[w] = dp[w] || dp[w - x];
    return dp[target];
}`,
      java: `public boolean canPartition(int[] a) {
    int total = 0;
    for (int x : a) total += x;
    if (total % 2 != 0) return false;
    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int x : a)
        for (int w = target; w >= x; w--)
            dp[w] = dp[w] || dp[w - x];
    return dp[target];
}`,
      python: `def can_partition(a):
    total = sum(a)
    if total % 2: return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in a:
        for w in range(target, x - 1, -1):
            dp[w] = dp[w] or dp[w - x]
    return dp[target]`,
    },
  },
];

// ───────────────────────── helpers ─────────────────────────
export const getProblem = (id) => PROBLEMS.find((p) => p.id === id);
export const getProblemsByTopic = (topicId) => PROBLEMS.filter((p) => p.topic === topicId);
export const getTopicsWithCounts = () => {
  const counts = {};
  for (const p of PROBLEMS) counts[p.topic] = (counts[p.topic] || 0) + 1;
  return counts;
};