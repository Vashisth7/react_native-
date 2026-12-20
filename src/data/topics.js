import { colors } from '../theme/colors';

export const TOPICS = [
  {
    id: 'arrays', title: 'Arrays', color: colors.blue,
    summary: 'Contiguous memory, O(1) index access.',
    notes: [
      'An array stores elements of the same type in contiguous memory.',
      'Access by index is O(1); insert/delete in the middle is O(n).',
      'Two-pointer and sliding-window are the most common array patterns.',
    ],
    examples: [
      {
        title: 'Reverse an Array',
        code: `void reverseArray(vector<int>& a) {
  int left = 0, right = a.size() - 1;
  while (left < right) {
    swap(a[left], a[right]);
    left++;
    right--;
  }
}`,
        explain: 'Two pointers start at opposite ends. Swap values, move both inward. O(n) time, O(1) space.',
        solutions: {
          cpp: `void reverseArray(vector<int>& a) {
  int left = 0, right = a.size() - 1;
  while (left < right) {
    swap(a[left], a[right]);
    left++;
    right--;
  }
}`,
          c: `void reverseArray(int a[], int n) {
  int left = 0, right = n - 1;
  while (left < right) {
    int temp = a[left]; a[left] = a[right]; a[right] = temp;
    left++; right--;
  }
}`,
          java: `static void reverseArray(int[] a) {
  int left = 0, right = a.length - 1;
  while (left < right) {
    int temp = a[left]; a[left] = a[right]; a[right] = temp;
    left++; right--;
  }
}`,
          javascript: `function reverseArray(a) {
  let left = 0, right = a.length - 1;
  while (left < right) {
    [a[left], a[right]] = [a[right], a[left]];
    left++; right--;
  }
  return a;
}`,
          python: `def reverse_array(a):
    left, right = 0, len(a) - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1; right -= 1
    return a`,
          csharp: `static void ReverseArray(int[] a) {
  int left = 0, right = a.Length - 1;
  while (left < right) {
    int temp = a[left]; a[left] = a[right]; a[right] = temp;
    left++; right--;
  }
}`,
        },
      },
      {
        title: 'Max Subarray (Kadane)',
        code: `int maxSubarraySum(vector<int>& a) {
  int current = a[0], best = a[0];
  for (int i = 1; i < a.size(); i++) {
    current = max(a[i], current + a[i]);
    best = max(best, current);
  }
  return best;
}`,
        explain: 'At each value, either start a new subarray or extend the current one. O(n) time, O(1) space.',
        solutions: {
          cpp: `int maxSubarraySum(vector<int>& a) {
  int current = a[0], best = a[0];
  for (int i = 1; i < a.size(); i++) {
    current = max(a[i], current + a[i]);
    best = max(best, current);
  }
  return best;
}`,
          c: `int maxSubarraySum(int a[], int n) {
  int current = a[0], best = a[0];
  for (int i = 1; i < n; i++) {
    if (a[i] > current + a[i]) current = a[i];
    else current += a[i];
    if (current > best) best = current;
  }
  return best;
}`,
          java: `static int maxSubarraySum(int[] a) {
  int current = a[0], best = a[0];
  for (int i = 1; i < a.length; i++) {
    current = Math.max(a[i], current + a[i]);
    best = Math.max(best, current);
  }
  return best;
}`,
          javascript: `function maxSubarraySum(a) {
  let current = a[0], best = a[0];
  for (let i = 1; i < a.length; i++) {
    current = Math.max(a[i], current + a[i]);
    best = Math.max(best, current);
  }
  return best;
}`,
          python: `def max_subarray_sum(a):
    current = best = a[0]
    for value in a[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best`,
          csharp: `static int MaxSubarraySum(int[] a) {
  int current = a[0], best = a[0];
  for (int i = 1; i < a.Length; i++) {
    current = Math.Max(a[i], current + a[i]);
    best = Math.Max(best, current);
  }
  return best;
}`,
        },
      },
    ],
  },
  {
    id: 'linkedlist', title: 'Linked List', color: colors.teal,
    summary: 'Nodes connected by pointers.',
    notes: [
      'Each node holds data and a pointer to the next node.',
      'Insert/delete at head is O(1); search is O(n).',
      'Fast & slow pointers detect cycles and find the middle.',
    ],
    examples: [
      { title: 'Reverse a linked list', code: `Node* reverse(Node* head) {\n  Node *prev = NULL, *cur = head;\n  while (cur) {\n    Node* next = cur->next;\n    cur->next = prev;\n    prev = cur;\n    cur = next;\n  }\n  return prev;\n}`, explain: 'Flip each next pointer while walking forward. O(n) time, O(1) space.' },
      { title: 'Detect cycle (Floyd)', code: `bool hasCycle(Node* head) {\n  Node *slow = head, *fast = head;\n  while (fast && fast->next) {\n    slow = slow->next;\n    fast = fast->next->next;\n    if (slow == fast) return true;\n  }\n  return false;\n}`, explain: 'If a cycle exists the fast pointer eventually catches the slow one.' },
    ],
  },
  {
    id: 'stackqueue', title: 'Stack & Queue', color: colors.orange,
    summary: 'LIFO and FIFO structures.',
    notes: [
      'Stack is LIFO: push and pop happen at the top.',
      'Queue is FIFO: enqueue at rear, dequeue from front.',
      'Stacks solve bracket matching and next-greater-element problems.',
    ],
    examples: [
      { title: 'Balanced parentheses', code: `bool valid(string s) {\n  stack<char> st;\n  for (char c : s) {\n    if (c=='('||c=='{'||c=='[') st.push(c);\n    else {\n      if (st.empty()) return false;\n      char t = st.top(); st.pop();\n      if ((c==')'&&t!='(')||(c=='}'&&t!='{')||(c==']'&&t!='[')) return false;\n    }\n  }\n  return st.empty();\n}`, explain: 'Push openers, pop on closers and compare. O(n).' },
      { title: 'Queue using STL', code: `queue<int> q;\nq.push(1); q.push(2);\ncout << q.front(); // 1\nq.pop();`, explain: 'push adds at rear, front reads the oldest, pop removes it.' },
    ],
  },
  {
    id: 'trees', title: 'Trees', color: colors.purple,
    summary: 'Hierarchical data, BST, traversals.',
    notes: [
      'A binary tree node has at most two children.',
      'Inorder of a BST gives sorted order.',
      'BFS uses a queue; DFS (pre/in/post) uses recursion or a stack.',
    ],
    examples: [
      { title: 'Inorder traversal', code: `void inorder(Node* r) {\n  if (!r) return;\n  inorder(r->left);\n  cout << r->val << " ";\n  inorder(r->right);\n}`, explain: 'Left → Root → Right. Visits every node once: O(n).' },
      { title: 'Height of a tree', code: `int height(Node* r) {\n  if (!r) return 0;\n  return 1 + max(height(r->left), height(r->right));\n}`, explain: 'Height = 1 + taller subtree. O(n).' },
    ],
  },
  {
    id: 'sorting', title: 'Sorting & Search', color: colors.blue,
    summary: 'Bubble, merge sort, binary search.',
    notes: [
      'Bubble/Selection/Insertion sort are O(n²).',
      'Merge sort is O(n log n) and stable; Quick sort averages O(n log n).',
      'Binary search needs a sorted array and runs in O(log n).',
    ],
    examples: [
      { title: 'Bubble sort', code: `void bubble(int a[], int n) {\n  for (int i = 0; i < n-1; i++)\n    for (int j = 0; j < n-i-1; j++)\n      if (a[j] > a[j+1]) swap(a[j], a[j+1]);\n}`, explain: 'Largest element bubbles to the end each pass. O(n²).' },
      { title: 'Binary search', code: `int bsearch(vector<int>& a, int x) {\n  int lo = 0, hi = a.size() - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == x) return mid;\n    if (a[mid] < x) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}`, explain: 'Halve the search range each step on a sorted array. O(log n).' },
    ],
  },
  {
    id: 'strings', title: 'Strings', color: colors.teal,
    summary: 'Palindromes, anagrams, frequency count.',
    notes: [
      'A string is an array of characters; in C++ use std::string.',
      'Frequency arrays of size 26 solve most anagram problems in O(n).',
      'Two pointers solve palindrome and reverse problems in O(1) space.',
    ],
    examples: [
      { title: 'Check palindrome', code: `bool isPalin(string s) {\n  int i = 0, j = s.size() - 1;\n  while (i < j) if (s[i++] != s[j--]) return false;\n  return true;\n}`, explain: 'Compare characters from both ends. O(n) time, O(1) space.' },
      { title: 'Valid anagram', code: `bool isAnagram(string a, string b) {\n  if (a.size() != b.size()) return false;\n  int f[26] = {0};\n  for (int i = 0; i < a.size(); i++) { f[a[i]-'a']++; f[b[i]-'a']--; }\n  for (int x : f) if (x) return false;\n  return true;\n}`, explain: 'Count letters of a, subtract letters of b; all zeros means anagram.' },
    ],
  },
  {
    id: 'recursion', title: 'Recursion', color: colors.orange,
    summary: 'Base case + smaller subproblem.',
    notes: [
      'Every recursive function needs a base case and a recursive case.',
      'Each call uses stack memory; too deep causes stack overflow.',
      'Backtracking = recursion that undoes a choice after trying it.',
    ],
    examples: [
      { title: 'Factorial', code: `int fact(int n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}`, explain: 'fact(4) = 4 × 3 × 2 × 1 = 24. O(n) time and stack space.' },
      { title: 'Print all subsets', code: `void subsets(vector<int>& a, int i, vector<int>& cur) {\n  if (i == a.size()) {\n    for (int x : cur) cout << x << " ";\n    cout << endl;\n    return;\n  }\n  cur.push_back(a[i]);\n  subsets(a, i + 1, cur);\n  cur.pop_back();\n  subsets(a, i + 1, cur);\n}`, explain: 'For each element choose take or skip. 2ⁿ subsets.' },
    ],
  },
  {
    id: 'hashing', title: 'Hashing', color: colors.purple,
    summary: 'Hash maps and sets for O(1) lookup.',
    notes: [
      'A hash function maps a key to an index; average lookup is O(1).',
      'unordered_map and unordered_set are C++ hash tables.',
      'Collisions are handled by chaining or open addressing.',
    ],
    examples: [
      { title: 'Two Sum', code: `vector<int> twoSum(vector<int>& a, int target) {\n  unordered_map<int,int> seen;\n  for (int i = 0; i < a.size(); i++) {\n    if (seen.count(target - a[i])) return {seen[target - a[i]], i};\n    seen[a[i]] = i;\n  }\n  return {};\n}`, explain: 'Store each value’s index and look for the needed partner. O(n).' },
      { title: 'Count frequency', code: `unordered_map<int,int> freq;\nfor (int x : a) freq[x]++;\nfor (auto& p : freq) cout << p.first << " -> " << p.second << endl;`, explain: 'Counts how many times each number appears. O(n).' },
    ],
  },
  {
    id: 'graphs', title: 'Graphs', color: colors.blue,
    summary: 'BFS, DFS and adjacency lists.',
    notes: [
      'A graph has vertices (nodes) and edges; it can be directed or undirected.',
      'Adjacency list uses O(V + E) space; adjacency matrix uses O(V²).',
      'BFS finds the shortest path in an unweighted graph; DFS explores deep first.',
    ],
    examples: [
      { title: 'BFS traversal', code: `void bfs(int src, vector<vector<int>>& adj) {\n  vector<bool> vis(adj.size(), false);\n  queue<int> q;\n  q.push(src); vis[src] = true;\n  while (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << " ";\n    for (int v : adj[u])\n      if (!vis[v]) { vis[v] = true; q.push(v); }\n  }\n}`, explain: 'Visit level by level using a queue. O(V + E).' },
      { title: 'DFS traversal', code: `void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis) {\n  vis[u] = true;\n  cout << u << " ";\n  for (int v : adj[u])\n    if (!vis[v]) dfs(v, adj, vis);\n}`, explain: 'Go as deep as possible, then backtrack. O(V + E).' },
    ],
  },
  {
    id: 'dp', title: 'Dynamic Programming', color: colors.teal,
    summary: 'Overlapping subproblems, memoization.',
    notes: [
      'DP stores answers of subproblems so they are not recomputed.',
      'Two styles: top-down (memoization) and bottom-up (tabulation).',
      'Look for overlapping subproblems and optimal substructure.',
    ],
    examples: [
      { title: 'Fibonacci (DP)', code: `int fib(int n) {\n  vector<int> dp(n + 1);\n  dp[0] = 0; dp[1] = 1;\n  for (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\n  return dp[n];\n}`, explain: 'Plain recursion is O(2ⁿ); DP makes it O(n).' },
      { title: '0/1 Knapsack', code: `int knap(vector<int>& wt, vector<int>& val, int W) {\n  vector<int> dp(W + 1, 0);\n  for (int i = 0; i < wt.size(); i++)\n    for (int w = W; w >= wt[i]; w--)\n      dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);\n  return dp[W];\n}`, explain: 'For each item, take it or skip it. O(n × W) time, O(W) space.' },
    ],
  },
];

export const getTopic = (id) => TOPICS.find((t) => t.id === id);