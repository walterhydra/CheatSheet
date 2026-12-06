import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface SeedPractical {
  number: number;
  title: string;
  language: string;
  code: string;
}

interface SeedSubject {
  shortCode: string;
  name: string;
  description: string;
  practicals: SeedPractical[];
}

const SEED_SUBJECTS: SeedSubject[] = [
  {
    shortCode: "CI",
    name: "Computational Intelligence",
    description:
      "Search strategies, fuzzy logic systems, neural networks, and evolutionary algorithms implemented cleanly in Python.",
    practicals: [
      {
        number: 1,
        title: "Breadth-First Search (BFS) & Depth-First Search (DFS) Traversal",
        language: "Python",
        code: `from collections import deque

def bfs(graph: dict[str, list[str]], start: str) -> list[str]:
    visited = set([start])
    queue = deque([start])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order

def dfs(graph: dict[str, list[str]], start: str, visited: set[str] | None = None) -> list[str]:
    if visited is None:
        visited = set()
    visited.add(start)
    order = [start]

    for neighbor in graph.get(start, []):
        if neighbor not in visited:
            order.extend(dfs(graph, neighbor, visited))
    return order

if __name__ == "__main__":
    sample_graph = {
        "A": ["B", "C"],
        "B": ["D", "E"],
        "C": ["F"],
        "D": [],
        "E": ["F"],
        "F": [],
    }
    print("BFS Order:", bfs(sample_graph, "A"))
    print("DFS Order:", dfs(sample_graph, "A"))`,
      },
      {
        number: 2,
        title: "A* Informed Pathfinding Algorithm on Weighted Graph",
        language: "Python",
        code: `import heapq

def a_star(
    graph: dict[str, list[tuple[str, int]]],
    heuristics: dict[str, int],
    start: str,
    goal: str,
) -> tuple[list[str], int] | None:
    open_heap: list[tuple[int, int, str, list[str]]] = [
        (heuristics[start], 0, start, [start])
    ]
    best_g: dict[str, int] = {start: 0}

    while open_heap:
        _, g_cost, current, path = heapq.heappop(open_heap)
        if current == goal:
            return path, g_cost

        for neighbor, weight in graph.get(current, []):
            new_g = g_cost + weight
            if new_g < best_g.get(neighbor, float("inf")):
                best_g[neighbor] = new_g
                f_cost = new_g + heuristics.get(neighbor, 0)
                heapq.heappush(open_heap, (f_cost, new_g, neighbor, path + [neighbor]))

    return None

if __name__ == "__main__":
    weighted_graph = {
        "S": [("A", 1), ("G", 10)],
        "A": [("B", 2), ("C", 1)],
        "B": [("D", 5)],
        "C": [("D", 3), ("G", 4)],
        "D": [("G", 2)],
        "G": [],
    }
    h = {"S": 5, "A": 3, "B": 4, "C": 2, "D": 6, "G": 0}
    print("Optimal Path:", a_star(weighted_graph, h, "S", "G"))`,
      },
      {
        number: 3,
        title: "Single-Layer Perceptron for Logic Gates (AND / OR)",
        language: "Python",
        code: `def step_activation(value: float) -> int:
    return 1 if value >= 0 else 0

def train_perceptron(
    inputs: list[tuple[int, int]],
    targets: list[int],
    lr: float = 0.1,
    epochs: int = 20,
) -> tuple[float, float, float]:
    w1, w2, bias = 0.0, 0.0, 0.0

    for _ in range(epochs):
        for (x1, x2), target in zip(inputs, targets):
            net = w1 * x1 + w2 * x2 + bias
            prediction = step_activation(net)
            error = target - prediction
            w1 += lr * error * x1
            w2 += lr * error * x2
            bias += lr * error

    return w1, w2, bias

if __name__ == "__main__":
    data = [(0, 0), (0, 1), (1, 0), (1, 1)]
    and_targets = [0, 0, 0, 1]
    weights = train_perceptron(data, and_targets)
    print("Trained Weights (w1, w2, bias):", weights)`,
      },
      {
        number: 4,
        title: "Fuzzy Set Operations and Membership Evaluation",
        language: "Python",
        code: `def fuzzy_union(a: dict[str, float], b: dict[str, float]) -> dict[str, float]:
    keys = set(a) | set(b)
    return {k: max(a.get(k, 0.0), b.get(k, 0.0)) for k in sorted(keys)}

def fuzzy_intersection(a: dict[str, float], b: dict[str, float]) -> dict[str, float]:
    keys = set(a) | set(b)
    return {k: min(a.get(k, 0.0), b.get(k, 0.0)) for k in sorted(keys)}

def fuzzy_complement(a: dict[str, float]) -> dict[str, float]:
    return {k: round(1.0 - v, 2) for k, v in a.items()}

if __name__ == "__main__":
    set_a = {"x1": 0.2, "x2": 0.7, "x3": 0.9}
    set_b = {"x1": 0.6, "x2": 0.4, "x3": 0.5}
    print("Union:", fuzzy_union(set_a, set_b))
    print("Intersection:", fuzzy_intersection(set_a, set_b))
    print("Complement A:", fuzzy_complement(set_a))`,
      },
      {
        number: 5,
        title: "Simple Genetic Algorithm for Function Maximization",
        language: "Python",
        code: `import random

def fitness(chromosome: str) -> int:
    x = int(chromosome, 2)
    return x * x

def select_parent(population: list[str]) -> str:
    candidates = random.sample(population, 2)
    return max(candidates, key=fitness)

def crossover(p1: str, p2: str) -> tuple[str, str]:
    point = random.randint(1, len(p1) - 1)
    return p1[:point] + p2[point:], p2[:point] + p1[point:]

def mutate(chromosome: str, rate: float = 0.05) -> str:
    bits = [
        ("1" if bit == "0" else "0") if random.random() < rate else bit
        for bit in chromosome
    ]
    return "".join(bits)

if __name__ == "__main__":
    random.seed(42)
    pop = [format(random.randint(0, 31), "05b") for _ in range(6)]
    for _ in range(10):
        next_pop = []
        while len(next_pop) < len(pop):
            c1, c2 = crossover(select_parent(pop), select_parent(pop))
            next_pop.extend([mutate(c1), mutate(c2)])
        pop = next_pop[: len(pop)]
    best = max(pop, key=fitness)
    print(f"Best chromosome: {best}, x={int(best, 2)}, fitness={fitness(best)}")`,
      },
    ],
  },
  {
    shortCode: "WN",
    name: "Wireless Networks",
    description:
      "Signal propagation models, MAC contention protocols, routing metrics, and packet simulation snippets.",
    practicals: [
      {
        number: 1,
        title: "Free-Space Path Loss & Received Signal Strength Calculator",
        language: "Python",
        code: `import math

def free_space_path_loss_db(distance_m: float, frequency_hz: float) -> float:
    speed_of_light = 3e8
    wavelength = speed_of_light / frequency_hz
    ratio = (4 * math.pi * distance_m) / wavelength
    return 20 * math.log10(ratio)

def received_power_dbm(tx_power_dbm: float, tx_gain_dbi: float, rx_gain_dbi: float, fspl_db: float) -> float:
    return tx_power_dbm + tx_gain_dbi + rx_gain_dbi - fspl_db

if __name__ == "__main__":
    fspl = free_space_path_loss_db(distance_m=100, frequency_hz=2.4e9)
    rx = received_power_dbm(20, 2.0, 2.0, fspl)
    print(f"FSPL: {fspl:.2f} dB | Rx Power: {rx:.2f} dBm")`,
      },
      {
        number: 2,
        title: "Pure ALOHA and Slotted ALOHA Throughput Simulation",
        language: "Python",
        code: `import math

def pure_aloha_throughput(load_g: float) -> float:
    return load_g * math.exp(-2 * load_g)

def slotted_aloha_throughput(load_g: float) -> float:
    return load_g * math.exp(-load_g)

if __name__ == "__main__":
    print("G\tPure ALOHA\tSlotted ALOHA")
    for step in range(1, 11):
        g = step * 0.2
        print(f"{g:.1f}\t{pure_aloha_throughput(g):.4f}\t\t{slotted_aloha_throughput(g):.4f}")`,
      },
      {
        number: 3,
        title: "CSMA/CD Binary Exponential Backoff Simulation",
        language: "JavaScript",
        code: `function computeBackoffSlots(collisionCount, maxExponent = 10) {
  const k = Math.min(collisionCount, maxExponent);
  const maxSlots = Math.pow(2, k) - 1;
  const chosenSlot = Math.floor(Math.random() * (maxSlots + 1));
  return { k, maxSlots, chosenSlot };
}

for (let attempt = 1; attempt <= 5; attempt++) {
  const result = computeBackoffSlots(attempt);
  console.log(\`Collision #\${attempt}: k=\${result.k}, wait=\${result.chosenSlot} slot times\`);
}`,
      },
    ],
  },
  {
    shortCode: "FOA",
    name: "Fundamentals of Algorithms",
    description:
      "Core divide-and-conquer, greedy, dynamic programming, and graph optimization algorithms.",
    practicals: [
      {
        number: 1,
        title: "Merge Sort & Quick Sort Divide-and-Conquer Comparison",
        language: "C++",
        code: `#include <iostream>
#include <vector>

void merge(std::vector<int>& arr, int left, int mid, int right) {
    std::vector<int> temp;
    int i = left, j = mid + 1;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);
        else temp.push_back(arr[j++]);
    }
    while (i <= mid) temp.push_back(arr[i++]);
    while (j <= right) temp.push_back(arr[j++]);

    for (int k = 0; k < static_cast<int>(temp.size()); ++k) {
        arr[left + k] = temp[k];
    }
}

void mergeSort(std::vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}

int main() {
    std::vector<int> values = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(values, 0, static_cast<int>(values.size()) - 1);
    for (int v : values) std::cout << v << " ";
    std::cout << std::endl;
    return 0;
}`,
      },
      {
        number: 2,
        title: "0/1 Knapsack Problem Using Dynamic Programming",
        language: "Python",
        code: `def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weights[i - 1] <= w:
                include = values[i - 1] + dp[i - 1][w - weights[i - 1]]
                exclude = dp[i - 1][w]
                dp[i][w] = max(include, exclude)
            else:
                dp[i][w] = dp[i - 1][w]

    return dp[n][capacity]

if __name__ == "__main__":
    w = [2, 3, 4, 5]
    v = [3, 4, 5, 6]
    print("Maximum Value:", knapsack_01(w, v, 5))`,
      },
      {
        number: 3,
        title: "Dijkstra's Shortest Path Algorithm with Priority Queue",
        language: "Java",
        code: `import java.util.*;

public class DijkstraShortestPath {
    static class Edge {
        int to, weight;
        Edge(int to, int weight) {
            this.to = to;
            this.weight = weight;
        }
    }

    public static int[] shortestPaths(int vertices, List<List<Edge>> adj, int source) {
        int[] dist = new int[vertices];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[source] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
        pq.offer(new int[]{source, 0});

        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int u = curr[0], d = curr[1];
            if (d > dist[u]) continue;

            for (Edge edge : adj.get(u)) {
                if (dist[u] + edge.weight < dist[edge.to]) {
                    dist[edge.to] = dist[u] + edge.weight;
                    pq.offer(new int[]{edge.to, dist[edge.to]});
                }
            }
        }
        return dist;
    }
}`,
      },
    ],
  },
  {
    shortCode: "CNS",
    name: "Cryptography and Network Security",
    description:
      "Classical ciphers, symmetric encryption primitives, modular arithmetic, and RSA key generation.",
    practicals: [
      {
        number: 1,
        title: "Caesar Cipher Encryption and Decryption",
        language: "C",
        code: `#include <stdio.h>
#include <ctype.h>

void caesarCipher(char text[], int shift, int decrypt) {
    int effectiveShift = decrypt ? (26 - (shift % 26)) : (shift % 26);
    for (int i = 0; text[i] != '\\0'; ++i) {
        if (isupper((unsigned char)text[i])) {
            text[i] = (char)(((text[i] - 'A' + effectiveShift) % 26) + 'A');
        } else if (islower((unsigned char)text[i])) {
            text[i] = (char)(((text[i] - 'a' + effectiveShift) % 26) + 'a');
        }
    }
}

int main(void) {
    char message[] = "Network Security Lab";
    caesarCipher(message, 3, 0);
    printf("Encrypted: %s\\n", message);
    caesarCipher(message, 3, 1);
    printf("Decrypted: %s\\n", message);
    return 0;
}`,
      },
      {
        number: 2,
        title: "Diffie-Hellman Key Exchange Protocol",
        language: "Python",
        code: `def diffie_hellman(p: int, g: int, private_a: int, private_b: int) -> tuple[int, int]:
    public_a = pow(g, private_a, p)
    public_b = pow(g, private_b, p)

    shared_secret_a = pow(public_b, private_a, p)
    shared_secret_b = pow(public_a, private_b, p)
    return shared_secret_a, shared_secret_b

if __name__ == "__main__":
    p_prime = 23
    generator = 5
    secret_a, secret_b = diffie_hellman(p_prime, generator, private_a=6, private_b=15)
    print(f"Alice Secret: {secret_a} | Bob Secret: {secret_b}")`,
      },
      {
        number: 3,
        title: "RSA Key Generation, Encryption, and Decryption",
        language: "Python",
        code: `import math

def mod_inverse(e: int, phi: int) -> int:
    return pow(e, -1, phi)

def rsa_demo(p: int, q: int, message: int) -> None:
    n = p * q
    phi = (p - 1) * (q - 1)
    e = next(k for k in range(3, phi, 2) if math.gcd(k, phi) == 1)
    d = mod_inverse(e, phi)

    ciphertext = pow(message, e, n)
    plaintext = pow(ciphertext, d, n)

    print(f"Public Key: ({e}, {n}) | Private Key: ({d}, {n})")
    print(f"Ciphertext: {ciphertext} | Decrypted: {plaintext}")

if __name__ == "__main__":
    rsa_demo(61, 53, 65)`,
      },
    ],
  },
  {
    shortCode: "DSML",
    name: "Data Science and Machine Learning",
    description:
      "Data preprocessing, SQL analytics queries, linear regression, clustering, and evaluation metrics.",
    practicals: [
      {
        number: 1,
        title: "Simple Linear Regression with Gradient Descent",
        language: "Python",
        code: `def fit_linear_regression(
    x_vals: list[float],
    y_vals: list[float],
    lr: float = 0.01,
    epochs: int = 1000,
) -> tuple[float, float]:
    m, b = 0.0, 0.0
    n = len(x_vals)

    for _ in range(epochs):
        dm = (-2 / n) * sum(x * (y - (m * x + b)) for x, y in zip(x_vals, y_vals))
        db = (-2 / n) * sum(y - (m * x + b) for x, y in zip(x_vals, y_vals))
        m -= lr * dm
        b -= lr * db

    return round(m, 4), round(b, 4)

if __name__ == "__main__":
    x = [1.0, 2.0, 3.0, 4.0, 5.0]
    y = [3.0, 5.0, 7.0, 9.0, 11.0]
    slope, intercept = fit_linear_regression(x, y)
    print(f"y = {slope}x + {intercept}")`,
      },
      {
        number: 2,
        title: "K-Means Clustering From Scratch",
        language: "Python",
        code: `import math
import random

def euclidean(p1: tuple[float, float], p2: tuple[float, float]) -> float:
    return math.hypot(p1[0] - p2[0], p1[1] - p2[1])

def kmeans(points: list[tuple[float, float]], k: int, iterations: int = 10):
    centroids = random.sample(points, k)
    for _ in range(iterations):
        clusters: list[list[tuple[float, float]]] = [[] for _ in range(k)]
        for pt in points:
            nearest = min(range(k), key=lambda idx: euclidean(pt, centroids[idx]))
            clusters[nearest].append(pt)
        centroids = [
            (
                sum(p[0] for p in cluster) / len(cluster),
                sum(p[1] for p in cluster) / len(cluster),
            )
            for cluster in clusters
            if cluster
        ]
    return centroids

if __name__ == "__main__":
    random.seed(7)
    pts = [(1, 1), (1.5, 2), (3, 4), (5, 7), (3.5, 5), (4.5, 5)]
    print("Centroids:", kmeans(pts, k=2))`,
      },
      {
        number: 3,
        title: "Exploratory Cohort Aggregation with Window Functions",
        language: "SQL",
        code: `WITH student_scores AS (
    SELECT
        department,
        student_id,
        AVG(score) AS avg_score
    FROM practical_submissions
    WHERE submitted_at >= CURRENT_DATE - INTERVAL '90 days'
    GROUP BY department, student_id
)
SELECT
    department,
    student_id,
    ROUND(avg_score, 2) AS avg_score,
    RANK() OVER (PARTITION BY department ORDER BY avg_score DESC) AS dept_rank
FROM student_scores
ORDER BY department, dept_rank;`,
      },
    ],
  },
];

async function main() {
  for (const subjectData of SEED_SUBJECTS) {
    const subject = await prisma.subject.upsert({
      where: { shortCode: subjectData.shortCode },
      update: {},
      create: {
        shortCode: subjectData.shortCode,
        name: subjectData.name,
        description: subjectData.description,
      },
    });

    for (const practicalData of subjectData.practicals) {
      await prisma.practical.upsert({
        where: {
          subjectId_number: {
            subjectId: subject.id,
            number: practicalData.number,
          },
        },
        update: {},
        create: {
          subjectId: subject.id,
          number: practicalData.number,
          title: practicalData.title,
          language: practicalData.language,
          code: practicalData.code,
        },
      });
    }
  }

  console.log("Seeded Cheatsheet by Milan database successfully.");
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
