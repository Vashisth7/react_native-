export const EXAMPLE_LANGUAGES = [
  { key: 'cpp', label: 'C++' },
  { key: 'c', label: 'C' },
  { key: 'java', label: 'Java' },
  { key: 'js', label: 'JavaScript' },       // ← was 'javascript', now matches languages.js
  { key: 'python', label: 'Python' },
  { key: 'csharp', label: 'C#' },
];

const SOLUTIONS = {
  linkedlist: [
    {
      cpp: `Node* reverse(Node* head) {
  Node* previous = nullptr;
  Node* current = head;
  while (current != nullptr) {
    Node* next = current->next;
    current->next = previous;
    previous = current;
    current = next;
  }
  return previous;
}`,
      c: `Node* reverse(Node* head) {
  Node* previous = NULL;
  Node* current = head;
  while (current != NULL) {
    Node* next = current->next;
    current->next = previous;
    previous = current;
    current = next;
  }
  return previous;
}`,
      java: `static Node reverse(Node head) {
  Node previous = null;
  Node current = head;
  while (current != null) {
    Node next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }
  return previous;
}`,
      js: `function reverse(head) {
  let previous = null;
  let current = head;
  while (current !== null) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }
  return previous;
}`,
      python: `def reverse(head):
    previous = None
    current = head
    while current is not None:
        next_node = current.next
        current.next = previous
        previous = current
        current = next_node
    return previous`,
      csharp: `static Node Reverse(Node head) {
  Node previous = null;
  Node current = head;
  while (current != null) {
    Node next = current.Next;
    current.Next = previous;
    previous = current;
    current = next;
  }
  return previous;
}`,
    },
    {
      cpp: `bool hasCycle(Node* head) {
  Node* slow = head;
  Node* fast = head;
  while (fast != nullptr && fast->next != nullptr) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
      c: `bool hasCycle(Node* head) {
  Node* slow = head;
  Node* fast = head;
  while (fast != NULL && fast->next != NULL) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
      java: `static boolean hasCycle(Node head) {
  Node slow = head;
  Node fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`,
      js: `function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
      python: `def has_cycle(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
      csharp: `static bool HasCycle(Node head) {
  Node slow = head;
  Node fast = head;
  while (fast != null && fast.Next != null) {
    slow = slow.Next;
    fast = fast.Next.Next;
    if (slow == fast) return true;
  }
  return false;
}`,
    },
  ],
  stackqueue: [
    {
      cpp: `bool isValid(string text) {
  stack<char> brackets;
  for (char current : text) {
    if (current == '(' || current == '{' || current == '[') {
      brackets.push(current);
    } else {
      if (brackets.empty()) return false;
      char open = brackets.top();
      brackets.pop();
      if ((current == ')' && open != '(') ||
          (current == '}' && open != '{') ||
          (current == ']' && open != '[')) return false;
    }
  }
  return brackets.empty();
}`,
      c: `bool isValid(const char* text) {
  int length = strlen(text);
  char* brackets = malloc((size_t)length);
  int top = 0;
  for (int i = 0; i < length; i++) {
    char current = text[i];
    if (current == '(' || current == '{' || current == '[') {
      brackets[top++] = current;
    } else {
      if (top == 0) { free(brackets); return false; }
      char open = brackets[--top];
      if ((current == ')' && open != '(') ||
          (current == '}' && open != '{') ||
          (current == ']' && open != '[')) {
        free(brackets); return false;
      }
    }
  }
  bool valid = top == 0;
  free(brackets);
  return valid;
}`,
      java: `static boolean isValid(String text) {
  Deque<Character> brackets = new ArrayDeque<>();
  for (char current : text.toCharArray()) {
    if (current == '(' || current == '{' || current == '[') {
      brackets.push(current);
    } else {
      if (brackets.isEmpty()) return false;
      char open = brackets.pop();
      if ((current == ')' && open != '(') ||
          (current == '}' && open != '{') ||
          (current == ']' && open != '[')) return false;
    }
  }
  return brackets.isEmpty();
}`,
      js: `function isValid(text) {
  const brackets = [];
  for (const current of text) {
    if ('({['.includes(current)) {
      brackets.push(current);
    } else {
      if (brackets.length === 0) return false;
      const open = brackets.pop();
      if ((current === ')' && open !== '(') ||
          (current === '}' && open !== '{') ||
          (current === ']' && open !== '[')) return false;
    }
  }
  return brackets.length === 0;
}`,
      python: `def is_valid(text):
    brackets = []
    pairs = {')': '(', '}': '{', ']': '['}
    for current in text:
        if current in '({[':
            brackets.append(current)
        else:
            if not brackets or brackets.pop() != pairs.get(current):
                return False
    return not brackets`,
      csharp: `static bool IsValid(string text) {
  Stack<char> brackets = new Stack<char>();
  foreach (char current in text) {
    if (current == '(' || current == '{' || current == '[') {
      brackets.Push(current);
    } else {
      if (brackets.Count == 0) return false;
      char open = brackets.Pop();
      if ((current == ')' && open != '(') ||
          (current == '}' && open != '{') ||
          (current == ']' && open != '[')) return false;
    }
  }
  return brackets.Count == 0;
}`,
    },
    {
      cpp: `queue<int> values;
values.push(10);
values.push(20);
int first = values.front();
values.pop();
cout << first << endl;`,
      c: `int values[10];
int front = 0, back = 0;
values[back++] = 10;
values[back++] = 20;
int first = values[front++];
printf("%d\\n", first);`,
      java: `Queue<Integer> values = new ArrayDeque<>();
values.add(10);
values.add(20);
int first = values.remove();
System.out.println(first);`,
      js: `const values = [];
values.push(10);
values.push(20);
const first = values.shift();
console.log(first);`,
      python: `from collections import deque

values = deque()
values.append(10)
values.append(20)
first = values.popleft()
print(first)`,
      csharp: `Queue<int> values = new Queue<int>();
values.Enqueue(10);
values.Enqueue(20);
int first = values.Dequeue();
Console.WriteLine(first);`,
    },
  ],
  trees: [
    {
      cpp: `void inorder(Node* root) {
  if (root == nullptr) return;
  inorder(root->left);
  cout << root->val << " ";
  inorder(root->right);
}`,
      c: `void inorder(Node* root) {
  if (root == NULL) return;
  inorder(root->left);
  printf("%d ", root->val);
  inorder(root->right);
}`,
      java: `static void inorder(Node root) {
  if (root == null) return;
  inorder(root.left);
  System.out.print(root.val + " ");
  inorder(root.right);
}`,
      js: `function inorder(root) {
  if (root === null) return;
  inorder(root.left);
  console.log(root.val);
  inorder(root.right);
}`,
      python: `def inorder(root):
    if root is None:
        return
    inorder(root.left)
    print(root.val, end=' ')
    inorder(root.right)`,
      csharp: `static void Inorder(Node root) {
  if (root == null) return;
  Inorder(root.Left);
  Console.Write(root.Val + " ");
  Inorder(root.Right);
}`,
    },
    {
      cpp: `int height(Node* root) {
  if (root == nullptr) return 0;
  return 1 + max(height(root->left), height(root->right));
}`,
      c: `int max(int a, int b) {
  return a > b ? a : b;
}
int height(Node* root) {
  if (root == NULL) return 0;
  return 1 + max(height(root->left), height(root->right));
}`,
      java: `static int height(Node root) {
  if (root == null) return 0;
  return 1 + Math.max(height(root.left), height(root.right));
}`,
      js: `function height(root) {
  if (root === null) return 0;
  return 1 + Math.max(height(root.left), height(root.right));
}`,
      python: `def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))`,
      csharp: `static int Height(Node root) {
  if (root == null) return 0;
  return 1 + Math.Max(Height(root.Left), Height(root.Right));
}`,
    },
  ],
  sorting: [
    {
      cpp: `void bubbleSort(vector<int>& values) {
  for (int end = values.size() - 1; end > 0; end--) {
    for (int i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        swap(values[i], values[i + 1]);
      }
    }
  }
}`,
      c: `void bubbleSort(int values[], int length) {
  for (int end = length - 1; end > 0; end--) {
    for (int i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        int temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
      }
    }
  }
}`,
      java: `static void bubbleSort(int[] values) {
  for (int end = values.length - 1; end > 0; end--) {
    for (int i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        int temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
      }
    }
  }
}`,
      js: `function bubbleSort(values) {
  for (let end = values.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
      }
    }
  }
  return values;
}`,
      python: `def bubble_sort(values):
    for end in range(len(values) - 1, 0, -1):
        for i in range(end):
            if values[i] > values[i + 1]:
                values[i], values[i + 1] = values[i + 1], values[i]
    return values`,
      csharp: `static void BubbleSort(int[] values) {
  for (int end = values.Length - 1; end > 0; end--) {
    for (int i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        int temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
      }
    }
  }
}`,
    },
    {
      cpp: `int binarySearch(const vector<int>& values, int target) {
  int low = 0, high = values.size() - 1;
  while (low <= high) {
    int middle = low + (high - low) / 2;
    if (values[middle] == target) return middle;
    if (values[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}`,
      c: `int binarySearch(const int values[], int length, int target) {
  int low = 0, high = length - 1;
  while (low <= high) {
    int middle = low + (high - low) / 2;
    if (values[middle] == target) return middle;
    if (values[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}`,
      java: `static int binarySearch(int[] values, int target) {
  int low = 0, high = values.length - 1;
  while (low <= high) {
    int middle = low + (high - low) / 2;
    if (values[middle] == target) return middle;
    if (values[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}`,
      js: `function binarySearch(values, target) {
  let low = 0, high = values.length - 1;
  while (low <= high) {
    const middle = low + Math.floor((high - low) / 2);
    if (values[middle] === target) return middle;
    if (values[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}`,
      python: `def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        middle = low + (high - low) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1`,
      csharp: `static int BinarySearch(int[] values, int target) {
  int low = 0, high = values.Length - 1;
  while (low <= high) {
    int middle = low + (high - low) / 2;
    if (values[middle] == target) return middle;
    if (values[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}`,
    },
  ],
  strings: [
    {
      cpp: `bool isPalindrome(const string& text) {
  int left = 0, right = text.size() - 1;
  while (left < right) {
    if (text[left] != text[right]) return false;
    left++; right--;
  }
  return true;
}`,
      c: `bool isPalindrome(const char* text) {
  int left = 0, right = (int)strlen(text) - 1;
  while (left < right) {
    if (text[left] != text[right]) return false;
    left++; right--;
  }
  return true;
}`,
      java: `static boolean isPalindrome(String text) {
  int left = 0, right = text.length() - 1;
  while (left < right) {
    if (text.charAt(left) != text.charAt(right)) return false;
    left++; right--;
  }
  return true;
}`,
      js: `function isPalindrome(text) {
  let left = 0, right = text.length - 1;
  while (left < right) {
    if (text[left] !== text[right]) return false;
    left++; right--;
  }
  return true;
}`,
      python: `def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]: return False
        left += 1; right -= 1
    return True`,
      csharp: `static bool IsPalindrome(string text) {
  int left = 0, right = text.Length - 1;
  while (left < right) {
    if (text[left] != text[right]) return false;
    left++; right--;
  }
  return true;
}`,
    },
    {
      cpp: `bool isAnagram(const string& a, const string& b) {
  if (a.size() != b.size()) return false;
  int counts[256] = {};
  for (size_t i = 0; i < a.size(); i++) {
    counts[(unsigned char)a[i]]++;
    counts[(unsigned char)b[i]]--;
  }
  for (int count : counts) if (count != 0) return false;
  return true;
}`,
      c: `bool isAnagram(const char* a, const char* b) {
  int counts[256] = {0};
  if (strlen(a) != strlen(b)) return false;
  for (int i = 0; a[i] != '\\0'; i++) {
    counts[(unsigned char)a[i]]++;
    counts[(unsigned char)b[i]]--;
  }
  for (int i = 0; i < 256; i++) if (counts[i] != 0) return false;
  return true;
}`,
      java: `static boolean isAnagram(String a, String b) {
  if (a.length() != b.length()) return false;
  int[] counts = new int[256];
  for (int i = 0; i < a.length(); i++) {
    counts[a.charAt(i)]++;
    counts[b.charAt(i)]--;
  }
  for (int count : counts) if (count != 0) return false;
  return true;
}`,
      js: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const counts = new Map();
  for (let i = 0; i < a.length; i++) {
    counts.set(a[i], (counts.get(a[i]) || 0) + 1);
    counts.set(b[i], (counts.get(b[i]) || 0) - 1);
  }
  return [...counts.values()].every((c) => c === 0);
}`,
      python: `def is_anagram(a, b):
    if len(a) != len(b): return False
    counts = {}
    for left, right in zip(a, b):
        counts[left] = counts.get(left, 0) + 1
        counts[right] = counts.get(right, 0) - 1
    return all(c == 0 for c in counts.values())`,
      csharp: `static bool IsAnagram(string a, string b) {
  if (a.Length != b.Length) return false;
  Dictionary<char, int> counts = new Dictionary<char, int>();
  for (int i = 0; i < a.Length; i++) {
    if (!counts.ContainsKey(a[i])) counts[a[i]] = 0;
    if (!counts.ContainsKey(b[i])) counts[b[i]] = 0;
    counts[a[i]]++;
    counts[b[i]]--;
  }
  foreach (int c in counts.Values) if (c != 0) return false;
  return true;
}`,
    },
  ],
  recursion: [
    {
      cpp: `long long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
      c: `long long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
      java: `static long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
      js: `function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
      python: `def factorial(n):
    if n <= 1: return 1
    return n * factorial(n - 1)`,
      csharp: `static long Factorial(int n) {
  if (n <= 1) return 1;
  return n * Factorial(n - 1);
}`,
    },
    {
      cpp: `void subsets(const vector<int>& values, int index, vector<int>& current) {
  if (index == values.size()) {
    cout << "{ ";
    for (int value : current) cout << value << " ";
    cout << "}" << endl;
    return;
  }
  current.push_back(values[index]);
  subsets(values, index + 1, current);
  current.pop_back();
  subsets(values, index + 1, current);
}`,
      c: `void subsets(const int values[], int length, int index, int current[], int size) {
  if (index == length) {
    printf("{ ");
    for (int i = 0; i < size; i++) printf("%d ", current[i]);
    printf("}\\n");
    return;
  }
  current[size] = values[index];
  subsets(values, length, index + 1, current, size + 1);
  subsets(values, length, index + 1, current, size);
}`,
      java: `static void subsets(int[] values, int index, List<Integer> current) {
  if (index == values.length) {
    System.out.println(current);
    return;
  }
  current.add(values[index]);
  subsets(values, index + 1, current);
  current.remove(current.size() - 1);
  subsets(values, index + 1, current);
}`,
      js: `function subsets(values, index = 0, current = []) {
  if (index === values.length) {
    console.log([...current]);
    return;
  }
  current.push(values[index]);
  subsets(values, index + 1, current);
  current.pop();
  subsets(values, index + 1, current);
}`,
      python: `def subsets(values, index=0, current=None):
    if current is None: current = []
    if index == len(values):
        print(current.copy()); return
    current.append(values[index])
    subsets(values, index + 1, current)
    current.pop()
    subsets(values, index + 1, current)`,
      csharp: `static void Subsets(int[] values, int index, List<int> current) {
  if (index == values.Length) {
    Console.WriteLine(string.Join(", ", current));
    return;
  }
  current.Add(values[index]);
  Subsets(values, index + 1, current);
  current.RemoveAt(current.Count - 1);
  Subsets(values, index + 1, current);
}`,
    },
  ],
  hashing: [
    {
      cpp: `vector<int> twoSum(const vector<int>& values, int target) {
  unordered_map<int, int> seen;
  for (int i = 0; i < values.size(); i++) {
    int needed = target - values[i];
    if (seen.count(needed)) return {seen[needed], i};
    seen[values[i]] = i;
  }
  return {};
}`,
      c: `void twoSum(const int values[], int length, int target) {
  for (int i = 0; i < length; i++) {
    for (int j = i + 1; j < length; j++) {
      if (values[i] + values[j] == target) {
        printf("%d %d\\n", i, j); return;
      }
    }
  }
  printf("No pair found\\n");
}`,
      java: `static int[] twoSum(int[] values, int target) {
  Map<Integer, Integer> seen = new HashMap<>();
  for (int i = 0; i < values.length; i++) {
    int needed = target - values[i];
    if (seen.containsKey(needed)) return new int[]{seen.get(needed), i};
    seen.put(values[i], i);
  }
  return new int[]{};
}`,
      js: `function twoSum(values, target) {
  const seen = new Map();
  for (let i = 0; i < values.length; i++) {
    const needed = target - values[i];
    if (seen.has(needed)) return [seen.get(needed), i];
    seen.set(values[i], i);
  }
  return [];
}`,
      python: `def two_sum(values, target):
    seen = {}
    for index, value in enumerate(values):
        needed = target - value
        if needed in seen: return [seen[needed], index]
        seen[value] = index
    return []`,
      csharp: `static int[] TwoSum(int[] values, int target) {
  Dictionary<int, int> seen = new Dictionary<int, int>();
  for (int i = 0; i < values.Length; i++) {
    int needed = target - values[i];
    if (seen.ContainsKey(needed)) return new[] { seen[needed], i };
    seen[values[i]] = i;
  }
  return Array.Empty<int>();
}`,
    },
    {
      cpp: `void printFrequencies(const vector<int>& values) {
  unordered_map<int, int> frequency;
  for (int value : values) frequency[value]++;
  for (const auto& entry : frequency) {
    cout << entry.first << " -> " << entry.second << endl;
  }
}`,
      c: `void printFrequencies(const int values[], int length) {
  for (int i = 0; i < length; i++) {
    int alreadyCounted = 0;
    for (int j = 0; j < i; j++) if (values[j] == values[i]) alreadyCounted = 1;
    if (alreadyCounted) continue;
    int count = 0;
    for (int j = i; j < length; j++) if (values[j] == values[i]) count++;
    printf("%d -> %d\\n", values[i], count);
  }
}`,
      java: `static void printFrequencies(int[] values) {
  Map<Integer, Integer> frequency = new LinkedHashMap<>();
  for (int value : values) frequency.put(value, frequency.getOrDefault(value, 0) + 1);
  for (Map.Entry<Integer, Integer> entry : frequency.entrySet()) {
    System.out.println(entry.getKey() + " -> " + entry.getValue());
  }
}`,
      js: `function printFrequencies(values) {
  const frequency = new Map();
  for (const value of values) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }
  for (const [value, count] of frequency) {
    console.log(value + ' -> ' + count);
  }
}`,
      python: `def print_frequencies(values):
    frequency = {}
    for value in values:
        frequency[value] = frequency.get(value, 0) + 1
    for value, count in frequency.items():
        print(f'{value} -> {count}')`,
      csharp: `static void PrintFrequencies(int[] values) {
  Dictionary<int, int> frequency = new Dictionary<int, int>();
  foreach (int value in values) {
    if (!frequency.ContainsKey(value)) frequency[value] = 0;
    frequency[value]++;
  }
  foreach (KeyValuePair<int, int> entry in frequency) {
    Console.WriteLine(entry.Key + " -> " + entry.Value);
  }
}`,
    },
  ],
  graphs: [
    {
      cpp: `void bfs(int start, const vector<vector<int>>& graph) {
  vector<bool> visited(graph.size(), false);
  queue<int> pending;
  visited[start] = true;
  pending.push(start);
  while (!pending.empty()) {
    int node = pending.front(); pending.pop();
    cout << node << " ";
    for (int next : graph[node]) {
      if (!visited[next]) { visited[next] = true; pending.push(next); }
    }
  }
}`,
      c: `void bfs(int start, int graph[][10], int size) {
  int visited[10] = {0};
  int pending[100], front = 0, back = 0;
  visited[start] = 1;
  pending[back++] = start;
  while (front < back) {
    int node = pending[front++];
    printf("%d ", node);
    for (int next = 0; next < size; next++) {
      if (graph[node][next] && !visited[next]) {
        visited[next] = 1;
        pending[back++] = next;
      }
    }
  }
}`,
      java: `static void bfs(int start, List<List<Integer>> graph) {
  boolean[] visited = new boolean[graph.size()];
  Queue<Integer> pending = new ArrayDeque<>();
  visited[start] = true;
  pending.add(start);
  while (!pending.isEmpty()) {
    int node = pending.remove();
    System.out.print(node + " ");
    for (int next : graph.get(node)) {
      if (!visited[next]) { visited[next] = true; pending.add(next); }
    }
  }
}`,
      js: `function bfs(start, graph) {
  const visited = new Set([start]);
  const pending = [start];
  for (let index = 0; index < pending.length; index++) {
    const node = pending[index];
    console.log(node);
    for (const next of graph[node]) {
      if (!visited.has(next)) {
        visited.add(next);
        pending.push(next);
      }
    }
  }
}`,
      python: `from collections import deque

def bfs(start, graph):
    visited = {start}
    pending = deque([start])
    while pending:
        node = pending.popleft()
        print(node, end=' ')
        for next_node in graph[node]:
            if next_node not in visited:
                visited.add(next_node)
                pending.append(next_node)`,
      csharp: `static void Bfs(int start, List<List<int>> graph) {
  bool[] visited = new bool[graph.Count];
  Queue<int> pending = new Queue<int>();
  visited[start] = true;
  pending.Enqueue(start);
  while (pending.Count > 0) {
    int node = pending.Dequeue();
    Console.Write(node + " ");
    foreach (int next in graph[node]) {
      if (!visited[next]) { visited[next] = true; pending.Enqueue(next); }
    }
  }
}`,
    },
    {
      cpp: `void dfs(int node, const vector<vector<int>>& graph, vector<bool>& visited) {
  visited[node] = true;
  cout << node << " ";
  for (int next : graph[node]) if (!visited[next]) dfs(next, graph, visited);
}`,
      c: `void dfs(int node, int graph[][10], int size, int visited[]) {
  visited[node] = 1;
  printf("%d ", node);
  for (int next = 0; next < size; next++) {
    if (graph[node][next] && !visited[next]) dfs(next, graph, size, visited);
  }
}`,
      java: `static void dfs(int node, List<List<Integer>> graph, boolean[] visited) {
  visited[node] = true;
  System.out.print(node + " ");
  for (int next : graph.get(node)) if (!visited[next]) dfs(next, graph, visited);
}`,
      js: `function dfs(node, graph, visited = new Set()) {
  visited.add(node);
  console.log(node);
  for (const next of graph[node]) if (!visited.has(next)) dfs(next, graph, visited);
}`,
      python: `def dfs(node, graph, visited=None):
    if visited is None: visited = set()
    visited.add(node)
    print(node, end=' ')
    for next_node in graph[node]:
        if next_node not in visited: dfs(next_node, graph, visited)`,
      csharp: `static void Dfs(int node, List<List<int>> graph, bool[] visited) {
  visited[node] = true;
  Console.Write(node + " ");
  foreach (int next in graph[node]) if (!visited[next]) Dfs(next, graph, visited);
}`,
    },
  ],
  dp: [
    {
      cpp: `int fibonacci(int n) {
  if (n <= 1) return n;
  vector<int> dp(n + 1);
  dp[0] = 0; dp[1] = 1;
  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
      c: `int fibonacci(int n) {
  if (n <= 1) return n;
  int dp[n + 1];
  dp[0] = 0; dp[1] = 1;
  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
      java: `static int fibonacci(int n) {
  if (n <= 1) return n;
  int[] dp = new int[n + 1];
  dp[0] = 0; dp[1] = 1;
  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
      js: `function fibonacci(n) {
  if (n <= 1) return n;
  const dp = Array(n + 1).fill(0);
  dp[1] = 1;
  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
      python: `def fibonacci(n):
    if n <= 1: return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
      csharp: `static int Fibonacci(int n) {
  if (n <= 1) return n;
  int[] dp = new int[n + 1];
  dp[1] = 1;
  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
    },
    {
      cpp: `int knapsack(const vector<int>& weights, const vector<int>& values, int capacity) {
  vector<int> dp(capacity + 1, 0);
  for (int i = 0; i < weights.size(); i++) {
    for (int space = capacity; space >= weights[i]; space--) {
      dp[space] = max(dp[space], values[i] + dp[space - weights[i]]);
    }
  }
  return dp[capacity];
}`,
      c: `int knapsack(const int weights[], const int values[], int count, int capacity) {
  int dp[capacity + 1];
  for (int space = 0; space <= capacity; space++) dp[space] = 0;
  for (int i = 0; i < count; i++) {
    for (int space = capacity; space >= weights[i]; space--) {
      int take = values[i] + dp[space - weights[i]];
      if (take > dp[space]) dp[space] = take;
    }
  }
  return dp[capacity];
}`,
      java: `static int knapsack(int[] weights, int[] values, int capacity) {
  int[] dp = new int[capacity + 1];
  for (int i = 0; i < weights.length; i++) {
    for (int space = capacity; space >= weights[i]; space--) {
      dp[space] = Math.max(dp[space], values[i] + dp[space - weights[i]]);
    }
  }
  return dp[capacity];
}`,
      js: `function knapsack(weights, values, capacity) {
  const dp = Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let space = capacity; space >= weights[i]; space--) {
      dp[space] = Math.max(dp[space], values[i] + dp[space - weights[i]]);
    }
  }
  return dp[capacity];
}`,
      python: `def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for weight, value in zip(weights, values):
        for space in range(capacity, weight - 1, -1):
            dp[space] = max(dp[space], value + dp[space - weight])
    return dp[capacity]`,
      csharp: `static int Knapsack(int[] weights, int[] values, int capacity) {
  int[] dp = new int[capacity + 1];
  for (int i = 0; i < weights.Length; i++) {
    for (int space = capacity; space >= weights[i]; space--) {
      dp[space] = Math.Max(dp[space], values[i] + dp[space - weights[i]]);
    }
  }
  return dp[capacity];
}`,
    },
  ],
};

export function getTopicExampleSolutions(topicId, exampleIndex) {
  return SOLUTIONS[topicId]?.[exampleIndex];
}