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
    shortCode: "CNS",
    name: "Cryptography and Network Security",
    description:
      "Classical substitution and transposition ciphers, brute-force cryptanalysis, DES, Extended Euclidean Algorithm, and RSA.",
    practicals: [
      {
        number: 1,
        title: "Caesar Cipher, Modified Caesar Cipher, and File-Based Caesar Cipher",
        language: "Python",
        code: `# A. Caesar Cipher Implementation
def caesar(text, key):
    result = ""

    for ch in text:
        if ch.isupper():
            result += chr((ord(ch) - ord('A') + key) % 26 + ord('A'))

        elif ch.islower():
            result += chr((ord(ch) - ord('a') + key) % 26 + ord('a'))

        else:
            result += ch  # Digits, spaces and symbols remain unchanged

    return result

# Input
text = input("Enter text: ")
key = int(input("Enter key: "))

# Encryption
encrypted = caesar(text, key)
print("Encrypted text:", encrypted)

# Decryption
decrypted = caesar(encrypted, -key)
print("Decrypted text:", decrypted)


# ==============================================================================
# B. Modified Caesar Cipher Implementation
# ==============================================================================
def modified_caesar(text, key):
    result = ""

    for ch in text:
        if ch.isupper():
            result += chr((ord(ch) - ord('A') + key) % 26 + ord('A'))
            key += 1

        elif ch.islower():
            result += chr((ord(ch) - ord('a') + key) % 26 + ord('a'))
            key += 1

        else:
            result += ch  # Digits and symbols remain unchanged

    return result

# Input
text = input("Enter text: ")
key = int(input("Enter key: "))

# Encryption
encrypted = modified_caesar(text, key)
print("Encrypted text:", encrypted)

# Decryption
decrypted = ""
current_key = key

for ch in encrypted:
    if ch.isupper():
        decrypted += chr((ord(ch) - ord('A') - current_key) % 26 + ord('A'))
        current_key += 1

    elif ch.islower():
        decrypted += chr((ord(ch) - ord('a') - current_key) % 26 + ord('a'))
        current_key += 1

    else:
        decrypted += ch

print("Decrypted text:", decrypted)


# ==============================================================================
# C. Caesar Cipher using File Handling Operations
# ==============================================================================
def caesar_file(text, key):
    result = ""

    for ch in text:
        if ch.isupper():
            result += chr((ord(ch) - ord('A') + key) % 26 + ord('A'))

        elif ch.islower():
            result += chr((ord(ch) - ord('a') + key) % 26 + ord('a'))

        else:
            result += ch  # Digits, spaces and symbols unchanged

    return result

# Read plaintext from file
with open("input.txt", "r") as file:
    plaintext = file.read()

# Enter key
key = int(input("Enter key: "))

# Encryption
encrypted = caesar_file(plaintext, key)

# Store encrypted text
with open("encrypted.txt", "w") as file:
    file.write(encrypted)

# Decryption
decrypted = caesar_file(encrypted, -key)

# Store decrypted text
with open("decrypted.txt", "w") as file:
    file.write(decrypted)

print("\\nEncryption completed.")
print("Encrypted text stored in encrypted.txt")
print("Decrypted text stored in decrypted.txt")`,
      },
      {
        number: 2,
        title: "Brute-Force Attack on Caesar Cipher",
        language: "Python",
        code: `def brute_force_caesar(ciphertext: str) -> None:
    print(f"\\nBrute-forcing: \\"{ciphertext}\\"")
    print("-" * 50)
    print(f"{'Key':<6} | {'Candidate Plaintext'}")
    print("-" * 50)

    for key in range(1, 26):
        plaintext = []
        for char in ciphertext:
            if char.isupper():
                # Shift backwards by key
                shifted = chr((ord(char) - ord("A") - key) % 26 + ord("A"))
                plaintext.append(shifted)
            elif char.islower():
                # Shift backwards by key
                shifted = chr((ord(char) - ord("a") - key) % 26 + ord("a"))
                plaintext.append(shifted)
            else:
                # Keep spaces and punctuation unchanged
                plaintext.append(char)

        print(f"{key:<6} | {''.join(plaintext)}")


if __name__ == "__main__":
    # Add your ciphertext messages here
    cipher_messages = [
        "Wkh txlfn eurzq ira mxpsv ryhu wkh odcb grj.",
        "Khoor, Zruog!",
    ]

    for cipher in cipher_messages:
        brute_force_caesar(cipher)`,
      },
      {
        number: 3,
        title: "Polyalphabetic Cipher (Vigenere Cipher) Encryption and Decryption",
        language: "Python",
        code: `def vigenere_cipher(text: str, key: str, mode: str = "encrypt") -> str:
    """Encrypts or decrypts text using the Vigenère (Polyalphabetic) cipher."""
    if not key.isalpha():
        raise ValueError("Key must contain only alphabetic characters.")

    key = key.upper()
    result = []
    key_index = 0

    for char in text:
        if char.isalpha():
            # Determine current shift from the repeating keyword
            shift = ord(key[key_index % len(key)]) - ord("A")
            if mode == "decrypt":
                shift = -shift

            # Shift while preserving uppercase / lowercase
            base = ord("A") if char.isupper() else ord("a")
            transformed_char = chr((ord(char) - base + shift) % 26 + base)
            result.append(transformed_char)

            # Advance the key pointer only for alphabetic characters
            key_index += 1
        else:
            # Non-alphabetic characters remain untouched
            result.append(char)

    return "".join(result)


def encrypt(text: str, key: str) -> str:
    return vigenere_cipher(text, key, mode="encrypt")


def decrypt(text: str, key: str) -> str:
    return vigenere_cipher(text, key, mode="decrypt")


if __name__ == "__main__":
    message = input("Enter text: ")
    keyword = input("Enter keyword: ")

    ciphertext = encrypt(message, keyword)
    print(f"Encrypted message : {ciphertext}")

    plaintext = decrypt(ciphertext, keyword)
    print(f"Decrypted message : {plaintext}")`,
      },
      {
        number: 4,
        title: "Playfair Cipher Encryption and Decryption",
        language: "Python",
        code: `# Playfair Cipher Implementation

def generate_matrix(key):
    key = key.upper().replace("J", "I")
    alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ"
    chars = ""

    for ch in key + alphabet:
        if ch.isalpha() and ch not in chars:
            chars += ch

    return [list(chars[i:i+5]) for i in range(0, 25, 5)]


def find_position(matrix, ch):
    for i in range(5):
        for j in range(5):
            if matrix[i][j] == ch:
                return i, j


def prepare_text(text):
    text = ''.join(ch for ch in text.upper() if ch.isalpha())
    text = text.replace("J", "I")
    result = ""
    i = 0

    while i < len(text):
        a = text[i]
        if i + 1 >= len(text):
            result += a + "X"
            i += 1
        elif text[i] == text[i + 1]:
            result += a + "X"
            i += 1
        else:
            result += a + text[i + 1]
            i += 2

    return result


def playfair(text, matrix, encrypt=True):
    text = prepare_text(text) if encrypt else text.upper().replace("J", "I")
    result = ""
    shift = 1 if encrypt else -1

    for i in range(0, len(text), 2):
        a, b = text[i], text[i + 1]
        r1, c1 = find_position(matrix, a)
        r2, c2 = find_position(matrix, b)

        if r1 == r2:
            result += matrix[r1][(c1 + shift) % 5]
            result += matrix[r2][(c2 + shift) % 5]
        elif c1 == c2:
            result += matrix[(r1 + shift) % 5][c1]
            result += matrix[(r2 + shift) % 5][c2]
        else:
            result += matrix[r1][c2]
            result += matrix[r2][c1]

    return result


key = input("Enter key: ")
plaintext = input("Enter plaintext: ")

matrix = generate_matrix(key)

print("\\nPlayfair Matrix:")
for row in matrix:
    print(" ".join(row))

ciphertext = playfair(plaintext, matrix, True)
print("Encrypted text:", ciphertext)

decrypted = playfair(ciphertext, matrix, False)
print("Decrypted text:", decrypted)`,
      },
      {
        number: 5,
        title: "Rail-Fence Cipher Encryption and Decryption",
        language: "Python",
        code: `def rail_fence_encrypt(text, rails):
    fence = [""] * rails
    row = 0
    direction = 1

    for ch in text:
        fence[row] += ch

        if row == 0:
            direction = 1
        elif row == rails - 1:
            direction = -1

        row += direction

    return "".join(fence)


def rail_fence_decrypt(ciphertext, rails):
    pattern = []
    row = 0
    direction = 1

    for _ in ciphertext:
        pattern.append(row)

        if row == 0:
            direction = 1
        elif row == rails - 1:
            direction = -1

        row += direction

    fence = [""] * rails
    index = 0

    for r in range(rails):
        count = pattern.count(r)
        fence[r] = list(ciphertext[index:index + count])
        index += count

    result = ""
    positions = [0] * rails

    for r in pattern:
        result += fence[r][positions[r]]
        positions[r] += 1

    return result


plaintext = input("Enter plaintext: ")
rails = int(input("Enter number of rails: "))

if rails < 2:
    print("Number of rails must be at least 2.")
else:
    ciphertext = rail_fence_encrypt(plaintext, rails)
    print("Encrypted text:", ciphertext)

    decrypted = rail_fence_decrypt(ciphertext, rails)
    print("Decrypted text:", decrypted)`,
      },
      {
        number: 6,
        title: "Hill Cipher Encryption and Decryption",
        language: "Python",
        code: `# Hill Cipher Implementation

def hill_encrypt(text, key):
    text = ''.join(c for c in text.upper() if c.isalpha()).replace('J', 'I')
    if len(text) % 2:
        text += 'X'

    result = ""
    for i in range(0, len(text), 2):
        a = ord(text[i]) - 65
        b = ord(text[i + 1]) - 65
        result += chr((key[0][0]*a + key[0][1]*b) % 26 + 65)
        result += chr((key[1][0]*a + key[1][1]*b) % 26 + 65)
    return result


def hill_decrypt(text, key):
    det = (key[0][0]*key[1][1] - key[0][1]*key[1][0]) % 26
    inv_det = next((i for i in range(26)
                    if (det * i) % 26 == 1), None)
    if inv_det is None:
        raise ValueError("Key matrix is not invertible modulo 26.")

    inverse = [
        [(key[1][1]*inv_det) % 26, (-key[0][1]*inv_det) % 26],
        [(-key[1][0]*inv_det) % 26, (key[0][0]*inv_det) % 26]
    ]

    result = ""
    for i in range(0, len(text), 2):
        a = ord(text[i]) - 65
        b = ord(text[i+1]) - 65
        result += chr((inverse[0][0]*a + inverse[0][1]*b) % 26 + 65)
        result += chr((inverse[1][0]*a + inverse[1][1]*b) % 26 + 65)
    return result


print("Enter 4 key matrix values row-wise:")
key = [[int(input("Row 1, column 1: ")),
        int(input("Row 1, column 2: "))],
       [int(input("Row 2, column 1: ")),
        int(input("Row 2, column 2: "))]]

text = input("Enter plaintext: ")

try:
    encrypted = hill_encrypt(text, key)
    print("Encrypted:", encrypted)
    print("Decrypted:", hill_decrypt(encrypted, key))
except ValueError as e:
    print(e)`,
      },
      {
        number: 7,
        title: "Columnar Transposition Cipher Encryption and Decryption",
        language: "Python",
        code: `# Columnar Transposition Cipher Implementation

def encrypt(text, key):
    text = ''.join(text.upper().split())
    cols = len(key)
    rows = (len(text) + cols - 1) // cols
    text += 'X' * (rows * cols - len(text))

    grid = [text[i:i+cols] for i in range(0, len(text), cols)]
    order = sorted(range(cols), key=lambda i: (key[i], i))

    return ''.join(grid[r][c] for c in order for r in range(rows))


def decrypt(cipher, key):
    cols = len(key)
    rows = len(cipher) // cols
    order = sorted(range(cols), key=lambda i: (key[i], i))
    grid = [[''] * cols for _ in range(rows)]

    index = 0
    for c in order:
        for r in range(rows):
            grid[r][c] = cipher[index]
            index += 1

    return ''.join(''.join(row) for row in grid)


text = input("Enter plaintext: ")
key = input("Enter keyword: ").upper()

if not key.isalpha():
    print("Key must contain letters only.")
else:
    cipher = encrypt(text, key)
    print("Encrypted:", cipher)
    print("Decrypted:", decrypt(cipher, key))`,
      },
      {
        number: 8,
        title: "Diffie-Hellman Key Exchange & Caesar Cipher (PDF Code)",
        language: "Python",
        code: `# Columnar Transposition Cipher Implementation

def encrypt(text, key):
    text = ''.join(text.upper().split())
    cols = len(key)
    rows = (len(text) + cols - 1) // cols
    text += 'X' * (rows * cols - len(text))

    grid = [text[i:i+cols] for i in range(0, len(text), cols)]
    order = sorted(range(cols), key=lambda i: (key[i], i))

    return ''.join(grid[r][c] for c in order for r in range(rows))


def decrypt(cipher, key):
    cols = len(key)
    rows = len(cipher) // cols
    order = sorted(range(cols), key=lambda i: (key[i], i))
    grid = [[''] * cols for _ in range(rows)]

    index = 0
    for c in order:
        for r in range(rows):
            grid[r][c] = cipher[index]
            index += 1

    return ''.join(''.join(row) for row in grid)


text = input("Enter plaintext: ")
key = input("Enter keyword: ").upper()

if not key.isalpha():
    print("Key must contain letters only.")
else:
    cipher = encrypt(text, key)
    print("Encrypted:", cipher)
    print("Decrypted:", decrypt(cipher, key))`,
      },
      {
        number: 9,
        title: "DES Encryption and Decryption Implementation",
        language: "Python",
        code: `# DES Encryption and Decryption Implementation

from Crypto.Cipher import DES
from Crypto.Util.Padding import pad, unpad
import base64

key_text = input("Enter 8-character key: ")

if len(key_text.encode()) != 8:
    print("Key must be exactly 8 bytes.")
else:
    key = key_text.encode()
    plaintext = input("Enter plaintext: ")

    cipher = DES.new(key, DES.MODE_ECB)
    encrypted = cipher.encrypt(pad(plaintext.encode(), 8))
    encoded = base64.b64encode(encrypted).decode()

    print("Encrypted (Base64):", encoded)

    cipher2 = DES.new(key, DES.MODE_ECB)
    decoded = base64.b64decode(encoded)
    decrypted = unpad(cipher2.decrypt(decoded), 8).decode()

    print("Decrypted:", decrypted)`,
      },
      {
        number: 10,
        title: "Extended Euclidean Algorithm for GCD and Modular Multiplicative Inverse",
        language: "Python",
        code: `def extended_gcd(a, b):
    if b == 0:
        return a, 1, 0

    gcd, x1, y1 = extended_gcd(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    return gcd, x, y


a = int(input("Enter first integer a: "))
b = int(input("Enter second integer b: "))

gcd, x, y = extended_gcd(a, b)

print("GCD:", gcd)
print("Bezout coefficients x, y:", x, y)

m = int(input("Enter modulus: "))

if m <= 1:
    print("Modulus must be greater than 1.")
else:
    gcd2, inverse_x, _ = extended_gcd(a, m)

    if gcd2 == 1:
        inverse = inverse_x % m
        print("Modular multiplicative inverse:", inverse)
        print("Verification:", (a * inverse) % m)
    else:
        print("Modular inverse does not exist.")`,
      },
      {
        number: 11,
        title: "RSA Encryption and Decryption Implementation",
        language: "Python",
        code: `# RSA Encryption and Decryption Implementation

def gcd(a, b):
    while b:
        a, b = b, a % b
    return a


p = int(input("Enter prime p: "))
q = int(input("Enter prime q: "))

n = p * q
phi = (p - 1) * (q - 1)

e = int(input("Enter public exponent e: "))

if p == q or p < 2 or q < 2 or gcd(e, phi) != 1:
    print("Invalid input. Use distinct primes and an e coprime to phi.")
else:
    d = pow(e, -1, phi)

    print("Public key (e, n):", (e, n))
    print("Private key (d, n):", (d, n))

    message = input("Enter message (letters/numbers): ").upper()

    if not message.isalnum():
        print("Use only letters and numbers.")
    else:
        encrypted = [pow(ord(ch), e, n) for ch in message]
        print("Encrypted message:", encrypted)

        decrypted = ''.join(chr(pow(c, d, n)) for c in encrypted)
        print("Decrypted message:", decrypted)`,
      },
    ],
  },
  {
    shortCode: "DSML",
    name: "Data Science and Machine Learning",
    description:
      "Data analysis with Pandas & Seaborn, data pre-processing, regression techniques, classification models, and PCA/LDA feature extraction.",
    practicals: [
      {
        number: 1,
        title: "Basic Understanding of Data Science and Frequently Useful Libraries",
        language: "Python",
        code: `# AIM: Basic Understanding of Data Science and frequently useful libraries.
# - Perform basic data analysis and merge - sort operations over dataset zoo.csv.
# - Perform data analysis and data visualization over dataset Covid cases in India.xlsx

# ==============================================================================
# 1. Perform basic data analysis and merge - sort operations over dataset zoo.csv
# ==============================================================================

# A. Read csv file using pandas
import pandas as pd

from google.colab import drive
drive.mount('/content/drive')

# Update this path if your dataset is stored in a different Google Drive folder.
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/zoo.csv")
data

# B. Basic data analysis
type(data)
data.shape
data.columns
data.head
data.head(3)
data.tail()
data.sample(min(2, len(data)))
data.animal
data['animal']
data[['animal', 'water_need']]
data.info()
data.isnull()
data.isnull().sum()
data.isna().sum()
data.describe()

# C. Create new dataset and merge it with zoo dataset
data1 = pd.DataFrame(
    [['elephant', 'vegetables'], ['tiger', 'meat'], ['zebra', 'grass'],
     ['kangaroo', 'grass'], ['cat', 'milk']],
    columns=['animal', 'food']
)

data.columns, data1.columns
data.shape, data1.shape

data.merge(data1)
data.merge(data1, how='left')
data.merge(data1, how='right')
data.merge(data1, how='outer')

# D. Sort Dataset
data.sort_values(by='water_need')
data.sort_values(by='water_need', ascending=False)
data.sort_values(by='water_need', ascending=False, ignore_index=True)
data.sort_values(by='water_need', ascending=False).reset_index()

# E. Replace Missing Values
data.merge(data1, how='left')
data.merge(data1, how='left').isna().sum()
data.merge(data1, how='left').fillna('?')


# ==============================================================================
# 2. Data analysis and visualization over dataset Covid cases in India.xlsx
# ==============================================================================

# A. Read excel file using pandas
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Update this path if your Excel file is stored in a different Google Drive folder.
data2 = pd.read_excel("/content/drive/MyDrive/ML_Dataset_Sem 1/Covid cases in India.csv")
data2

# B. Basic data analysis
type(data2)
data2.shape
data2.columns
data2.head(3)
data2.tail()
data2.sample(min(2, len(data2)))
data2.Active
data2['Active']
data2[['Active', 'Name of State / UT']]
data2.info()
data2.isnull().sum()
data2.isna().sum()
data2.describe()

# C. Display Different Columns
print('All column names:', data2.columns.tolist())
data2['Name of State / UT']
data2['Active']
data2['Deaths']

# D. Store different rows in a new DataFrame
new_df = data2.iloc[0:5].copy()
new_df

# E. Identify state details with active cases > 500
data2[data2['Active'] > 500]
data2.loc[data2['Active'] > 500, ['Name of State / UT', 'Active', 'Deaths']]
data2.iloc[(data2['Active'] > 500).values, [1, 3, 5]]

# F. Print Columns: State, Active, Death with Active > 500 and death > 100
data2.loc[(data2['Active'] > 500) & (data2['Deaths'] > 100), ['Name of State / UT', 'Active', 'Deaths']]
data2.iloc[((data2['Active'] > 500) & (data2['Deaths'] > 100)).values, [1, 3, 5]]

# G. Display top 5 state details with highest deaths
data2.sort_values('Deaths', ascending=False).head(5)
data2.nlargest(5, 'Deaths')

# H. Display 5 states with least value of deaths
data2.nsmallest(5, 'Deaths')

# I. Drop rows with missing values
data2.isna().sum()
data2_clean = data2.dropna().copy()
data2_clean
data2_clean.isna().sum()

# J. Print Average number of Confirmed Cases
if 'TotalConfirmedCases' in data2.columns:
    data2['TotalConfirmedCases'].mean()
else:
    print("Column 'TotalConfirmedCases' is not available.")

# K. Create New Column Total Cases by adding active, recovered, and deaths
# Keep the original dataframe unchanged and create Total_Cases in a copy.
data2_analysis = data2.copy()
required_columns = ['Active', 'Recovered', 'Deaths']
if all(column in data2_analysis.columns for column in required_columns):
    data2_analysis['Total_Cases'] = (
        data2_analysis['Active'] + data2_analysis['Recovered'] + data2_analysis['Deaths']
    )
    data2_analysis[['Active', 'Recovered', 'Deaths', 'Total_Cases']]
else:
    print("One or more required columns are missing:", required_columns)

# L. Replace missing values with mean(), median(), and mode()
data2.isna().sum()
data2.head()

data2_mean = data2.copy()
data2_median = data2.copy()
data2_mode = data2.copy()

data2_mean['Active'] = data2_mean['Active'].fillna(data2_mean['Active'].mean())

data2_median['Active'] = data2_median['Active'].fillna(data2_median['Active'].median())

active_mode = data2_mode['Active'].mode()
if not active_mode.empty:
    data2_mode['Active'] = data2_mode['Active'].fillna(active_mode.iloc[0])

print("Missing Active values after mean replacement:", data2_mean['Active'].isna().sum())
print("Missing Active values after median replacement:", data2_median['Active'].isna().sum())
print("Missing Active values after mode replacement:", data2_mode['Active'].isna().sum())

# M. Use matplotlib, seaborn library for Data Visualization
data2.columns

plt.figure(figsize=(16, 8))
sns.barplot(
    data=data2.dropna(subset=['Name of State / UT', 'Active']),
    x='Name of State / UT',
    y='Active'
)
plt.xticks(rotation=70, horizontalalignment='right', fontsize='x-large')
plt.tight_layout()
plt.show()

# N. Create graph with columns 'Name of State / UT' and y-axis 'Active'
plt.figure(figsize=(14, 6))
sns.barplot(
    data=data2.dropna(subset=['Name of State / UT', 'Active']),
    x='Name of State / UT',
    y='Active'
)
plt.title('State-wise Active COVID-19 Cases in India')
plt.xlabel('Name of State / UT')
plt.ylabel('Active Cases')
plt.xticks(rotation=60, ha='right')
plt.tight_layout()
plt.show()`,
      },
      {
        number: 2,
        title: "Understanding of Data Pre-processing (Imputation, Encoding & Scaling)",
        language: "Python",
        code: `# AIM: Understanding of Data Pre-processing.
# - Standard Scaler + Mean Imputation (dataset1.csv)
# - Working with dataset2.csv using One-Hot Encoding
# - Min-Max Scaler + Median Imputation (dataset1.csv)
# - Robust Scaler + Mode Imputation (dataset1.csv)

# ==============================================================================
# 1. Understanding of Data Pre-processing for given dataset1
# ==============================================================================

# A. Import libraries
import pandas as pd
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import LabelEncoder
from sklearn.preprocessing import StandardScaler
from sklearn.preprocessing import MinMaxScaler
from sklearn.preprocessing import RobustScaler
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer

# B. Connect Google Drive
from google.colab import drive
drive.mount('/content/drive')

# C. Read dataset1.csv using pandas
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset1.csv")
data.replace("?", np.nan, inplace=True)
data

# D. Basic data analysis
data.info()
data.describe()
data.isna().sum()
data.Purchased.unique()
data.Purchased.nunique()
data.Purchased.value_counts()

# E. Split dataset into input and output
x = data.iloc[:, :-1].values
y = data.iloc[:, -1].values
x.shape
y.shape

# F. Handling missing values
print("Data Shape:", data.shape)
data2 = data.dropna()
print("Data 2 Shape:", data2.shape)

# G. Standard Scaler + Mean Imputation
print("=================================Standard Scaler + Mean Imputation========================================")
si = SimpleImputer(missing_values=np.nan, strategy="mean")
x[:, [1, 2]] = si.fit_transform(x[:, [1, 2]])
x

# H. Convert categorical values into numbers using LabelEncoder
le = LabelEncoder()
x[:, 0] = le.fit_transform(x[:, 0])
x

# I. Apply Standard Scaling
ss = StandardScaler()
x = ss.fit_transform(x)
x


# ==============================================================================
# 2. Working with dataset2.csv using One-Hot Encoding
# ==============================================================================

# A. Read dataset2.csv using pandas
dataset2 = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset2.csv")
dataset2.replace("?", np.nan, inplace=True)
dataset2

# B. Convert dataset into array
x = dataset2.iloc[:, :].values
x

# C. Apply One-Hot Encoding on column 0
ct = ColumnTransformer([("col0", OneHotEncoder(), [0])], remainder="passthrough")
ct
x = ct.fit_transform(x)
x

# D. Remove first dummy column
x = x[:, 1:]
x

# E. Apply One-Hot Encoding on column 3
ct = ColumnTransformer([("col1", OneHotEncoder(), [3])], remainder="passthrough")
x = ct.fit_transform(x)
x

# F. Remove first dummy column
x = x[:, 1:]
x
print("================================================================================================")


# ==============================================================================
# 3. Understanding of Data Pre-processing using Min-Max Scaler
# ==============================================================================

# A. Read dataset1.csv using pandas
print("=================================Min-Max Scaler + Median Imputation========================================")
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset1.csv")
data.replace("?", np.nan, inplace=True)
data

# B. Basic data analysis
data.info()
data.describe()
data.isna().sum()
data.Purchased.unique()
data.Purchased.nunique()
data.Purchased.value_counts()

# C. Split dataset into input and output
x = data.iloc[:, :-1].values
y = data.iloc[:, -1].values
x.shape
y.shape

# D. Handling missing values
print("Data Shape:", data.shape)
data2 = data.dropna()
print("Data 2 Shape:", data2.shape)

# E. Apply Median Imputation
si = SimpleImputer(missing_values=np.nan, strategy="median")
x[:, [1, 2]] = si.fit_transform(x[:, [1, 2]])
print("After Median Imputation:")
x

# F. Convert categorical values into numbers using LabelEncoder
le = LabelEncoder()
x[:, 0] = le.fit_transform(x[:, 0])
x

# G. Apply Min-Max Scaling
mms = MinMaxScaler()
x = mms.fit_transform(x)
print("After Min-Max Scaling:")
x


# ==============================================================================
# 4. Working with dataset2.csv using One-Hot Encoding
# ==============================================================================

# A. Read dataset2.csv using pandas
dataset2 = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset2.csv")
dataset2.replace("?", np.nan, inplace=True)
dataset2

# B. Convert dataset into array
x = dataset2.iloc[:, :].values
x

# C. Apply One-Hot Encoding on column 0
ct = ColumnTransformer([("col0", OneHotEncoder(), [0])], remainder="passthrough")
ct
x = ct.fit_transform(x)
x

# D. Remove first dummy column
x = x[:, 1:]
x

# E. Apply One-Hot Encoding on column 3
ct = ColumnTransformer([("col1", OneHotEncoder(), [3])], remainder="passthrough")
x = ct.fit_transform(x)
x

# F. Remove first dummy column
x = x[:, 1:]
x


# ==============================================================================
# 5. Understanding of Data Pre-processing using Robust Scaler
# ==============================================================================

# A. Read dataset1.csv using pandas
print("=================================Robust Scaler + Mode Imputation========================================")
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset1.csv")
data.replace("?", np.nan, inplace=True)
data

# B. Basic data analysis
data.info()
data.describe()
data.isna().sum()
data.Purchased.unique()
data.Purchased.nunique()
data.Purchased.value_counts()

# C. Split dataset into input and output
x = data.iloc[:, :-1].values
y = data.iloc[:, -1].values
x.shape
y.shape

# D. Handling missing values
print("Data Shape:", data.shape)
data2 = data.dropna()
print("Data 2 Shape:", data2.shape)

# E. Apply Mode Imputation
si = SimpleImputer(missing_values=np.nan, strategy="most_frequent")
x[:, [1, 2]] = si.fit_transform(x[:, [1, 2]])
print("After Mode Imputation:")
x

# F. Convert categorical values into numbers using LabelEncoder
le = LabelEncoder()
x[:, 0] = le.fit_transform(x[:, 0])
x

# G. Apply Robust Scaling
rs = RobustScaler()
x = rs.fit_transform(x)
print("After Robust Scaling:")
x


# ==============================================================================
# 6. Working with dataset2.csv using One-Hot Encoding
# ==============================================================================

# A. Read dataset2.csv using pandas
dataset2 = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset2.csv")
dataset2.replace("?", np.nan, inplace=True)
dataset2

# B. Convert dataset into array
x = dataset2.iloc[:, :].values
x

# C. Apply One-Hot Encoding on column 0
ct = ColumnTransformer([("col0", OneHotEncoder(), [0])], remainder="passthrough")
ct
x = ct.fit_transform(x)
x

# D. Remove first dummy column
x = x[:, 1:]
x

# E. Apply One-Hot Encoding on column 3
ct = ColumnTransformer([("col1", OneHotEncoder(), [3])], remainder="passthrough")
x = ct.fit_transform(x)
x

# F. Remove first dummy column
x = x[:, 1:]
x`,
      },
      {
        number: 3,
        title: "Implementation of Regression Techniques (Simple, Multiple & Polynomial)",
        language: "Python",
        code: `# AIM: Implementation of Regression Techniques.
# - Simple Linear Regression using dataset3.xlsx
# - Multiple Linear Regression using dataset4.xlsx
# - Polynomial Regression using dataset4.xlsx
# - Compare Regression Model Performance

# A. Import required libraries
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler, PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

pd.set_option("display.max_columns", None)

# B. Connect Google Drive
from google.colab import drive
drive.mount('/content/drive')


# ==============================================================================
# 1. Simple Linear Regression using dataset3.xlsx
# ==============================================================================

# A. Read the dataset
data3 = pd.read_excel("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset3.xlsx")
data3.replace("?", np.nan, inplace=True)
print(data3.head())

# B. Data analysis
data3.info()
data3.describe(include="all")
print("Missing values:\\n", data3.isna().sum())
print("Dataset shape:", data3.shape)
print("Columns:", data3.columns.tolist())

# C. Select input and output
# Select first column as X and last column as y
simple_feature = data3.columns[0]
target3 = data3.columns[-1]

print("Predictor:", simple_feature)
print("Target:", target3)

# Simple Linear Regression requires a numeric predictor and numeric target
X3 = data3[[simple_feature]].copy()
y3 = pd.to_numeric(data3[target3], errors="coerce")

# Convert predictor to numeric; non-numeric values become missing
X3[simple_feature] = pd.to_numeric(X3[simple_feature], errors="coerce")

# Remove rows where target is missing, since target values cannot be imputed for evaluation
valid_rows = y3.notna()
X3 = X3.loc[valid_rows]
y3 = y3.loc[valid_rows]

X_train3, X_test3, y_train3, y_test3 = train_test_split(
    X3, y3, test_size=0.2, random_state=42
)

print("Training shape:", X_train3.shape)
print("Testing shape:", X_test3.shape)

# D. Preprocessing and model training
simple_model = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("regressor", LinearRegression())
])

simple_model.fit(X_train3, y_train3)
print("Simple Linear Regression model trained.")

# E. Prediction
y_pred3 = simple_model.predict(X_test3)
results3 = pd.DataFrame({
    "Actual": y_test3.to_numpy(),
    "Predicted": y_pred3
})
print(results3)

# F. Evaluation
mae3 = mean_absolute_error(y_test3, y_pred3)
mse3 = mean_squared_error(y_test3, y_pred3)
rmse3 = np.sqrt(mse3)
r2_3 = r2_score(y_test3, y_pred3)

print("Simple Linear Regression Evaluation")
print("MAE :", mae3)
print("MSE :", mse3)
print("RMSE:", rmse3)
print("R2 Score:", r2_3)

# G. Visualization
# Sort test points by predictor so the fitted line is drawn in order
plot_df3 = X_test3.copy()
plot_df3["Actual"] = y_test3
plot_df3["Predicted"] = y_pred3
plot_df3 = plot_df3.sort_values(by=simple_feature)

plt.figure(figsize=(8, 5))
plt.scatter(X_train3[simple_feature], y_train3, label="Training data")
plt.scatter(X_test3[simple_feature], y_test3, label="Test data")
plt.plot(plot_df3[simple_feature], plot_df3["Predicted"], label="Regression line")
plt.title("Simple Linear Regression")
plt.xlabel(simple_feature)
plt.ylabel(target3)
plt.legend()
plt.tight_layout()
plt.show()

# H. Predict a new value (optional)
# Replace the example value with a value suitable for your predictor
example_value = X3[simple_feature].median()
new_sample3 = pd.DataFrame({simple_feature: [example_value]})
print("Input:", new_sample3)
print("Predicted target:", simple_model.predict(new_sample3)[0])


# ==============================================================================
# 2. Multiple Linear Regression using dataset4.xlsx
# ==============================================================================

# A. Read and inspect the dataset
data4 = pd.read_excel("/content/drive/MyDrive/ML_Dataset_Sem 1/dataset4.xlsx")
data4.replace("?", np.nan, inplace=True)
print(data4.head())

data4.info()
data4.describe(include="all")
print("Missing values:\\n", data4.isna().sum())
print("Dataset shape:", data4.shape)
print("Columns:", data4.columns.tolist())

# B. Preprocess and split the dataset
target4 = data4.columns[-1]
X4 = data4.drop(columns=[target4]).copy()
y4 = data4[target4].copy()

# Regression target must be numeric
y4 = pd.to_numeric(y4, errors="coerce")
valid_rows4 = y4.notna()
X4 = X4.loc[valid_rows4]
y4 = y4.loc[valid_rows4]

numeric_features4 = X4.select_dtypes(include=["number"]).columns.tolist()
categorical_features4 = X4.select_dtypes(exclude=["number"]).columns.tolist()

numeric_transformer4 = Pipeline([
    ("imputer", SimpleImputer(strategy="median"))
])

categorical_transformer4 = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("onehot", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor4 = ColumnTransformer([
    ("num", numeric_transformer4, numeric_features4),
    ("cat", categorical_transformer4, categorical_features4)
])

X_train4, X_test4, y_train4, y_test4 = train_test_split(
    X4, y4, test_size=0.2, random_state=42
)

print("Target:", target4)
print("Numeric features:", numeric_features4)
print("Categorical features:", categorical_features4)
print("Training shape:", X_train4.shape)
print("Testing shape:", X_test4.shape)

# C. Train Multiple Linear Regression model
multiple_model = Pipeline([
    ("preprocessing", preprocessor4),
    ("regressor", LinearRegression())
])

multiple_model.fit(X_train4, y_train4)
print("Multiple Linear Regression model trained.")

# D. Prediction
y_pred4 = multiple_model.predict(X_test4)
results4 = pd.DataFrame({
    "Actual": y_test4.to_numpy(),
    "Predicted": y_pred4
})
print(results4)

# E. Evaluation
mae4 = mean_absolute_error(y_test4, y_pred4)
mse4 = mean_squared_error(y_test4, y_pred4)
rmse4 = np.sqrt(mse4)
r2_4 = r2_score(y_test4, y_pred4)

print("Multiple Linear Regression Evaluation")
print("MAE :", mae4)
print("MSE :", mse4)
print("RMSE:", rmse4)
print("R2 Score:", r2_4)

# F. Visualization: Actual vs Predicted
plt.figure(figsize=(7, 5))
plt.scatter(y_test4, y_pred4)
min_value = min(y_test4.min(), y_pred4.min())
max_value = max(y_test4.max(), y_pred4.max())
plt.plot([min_value, max_value], [min_value, max_value], linestyle="--")
plt.title("Multiple Linear Regression: Actual vs Predicted")
plt.xlabel("Actual values")
plt.ylabel("Predicted values")
plt.tight_layout()
plt.show()


# ==============================================================================
# 3. Polynomial Regression using dataset4.xlsx
# ==============================================================================

# A. Select predictor and prepare data
numeric_predictors4 = data4.drop(columns=[target4]).select_dtypes(include=["number"]).columns.tolist()

if not numeric_predictors4:
    raise ValueError("Polynomial Regression needs at least one numeric predictor column in dataset4.xlsx.")

poly_feature = numeric_predictors4[0]
X_poly_all = data4[[poly_feature]].copy()
y_poly_all = pd.to_numeric(data4[target4], errors="coerce")
X_poly_all[poly_feature] = pd.to_numeric(X_poly_all[poly_feature], errors="coerce")

valid_poly = y_poly_all.notna()
X_poly_all = X_poly_all.loc[valid_poly]
y_poly_all = y_poly_all.loc[valid_poly]

X_train_poly, X_test_poly, y_train_poly, y_test_poly = train_test_split(
    X_poly_all, y_poly_all, test_size=0.2, random_state=42
)

print("Polynomial predictor:", poly_feature)
print("Target:", target4)
print("Training shape:", X_train_poly.shape)
print("Testing shape:", X_test_poly.shape)

# B. Preprocessing, polynomial feature generation, and training
degree = 2  # Change to 3 or 4 to test a higher-degree polynomial

polynomial_model = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("polynomial_features", PolynomialFeatures(degree=degree, include_bias=False)),
    ("regressor", LinearRegression())
])

polynomial_model.fit(X_train_poly, y_train_poly)
print(f"Polynomial Regression model trained with degree {degree}.")

# C. Prediction
y_pred_poly = polynomial_model.predict(X_test_poly)
poly_results = pd.DataFrame({
    "Actual": y_test_poly.to_numpy(),
    "Predicted": y_pred_poly
})
print(poly_results)

# D. Evaluation
mae_poly = mean_absolute_error(y_test_poly, y_pred_poly)
mse_poly = mean_squared_error(y_test_poly, y_pred_poly)
rmse_poly = np.sqrt(mse_poly)
r2_poly = r2_score(y_test_poly, y_pred_poly)

print("Polynomial Regression Evaluation")
print("MAE :", mae_poly)
print("MSE :", mse_poly)
print("RMSE:", rmse_poly)
print("R2 Score:", r2_poly)

# E. Visualization: Polynomial curve
# Generate evenly spaced x-values and predict a smooth curve
x_min = X_poly_all[poly_feature].min()
x_max = X_poly_all[poly_feature].max()
x_curve = pd.DataFrame({poly_feature: np.linspace(x_min, x_max, 200)})
y_curve = polynomial_model.predict(x_curve)

plt.figure(figsize=(8, 5))
plt.scatter(X_train_poly[poly_feature], y_train_poly, label="Training data")
plt.scatter(X_test_poly[poly_feature], y_test_poly, label="Test data")
plt.plot(x_curve[poly_feature], y_curve, label=f"Polynomial curve (degree {degree})")
plt.title("Polynomial Regression")
plt.xlabel(poly_feature)
plt.ylabel(target4)
plt.legend()
plt.tight_layout()
plt.show()


# ==============================================================================
# 4. Compare Regression Model Performance
# ==============================================================================

comparison = pd.DataFrame([
    {
        "Model": "Simple Linear Regression (dataset3)",
        "MAE": mae3,
        "MSE": mse3,
        "RMSE": rmse3,
        "R2 Score": r2_3
    },
    {
        "Model": "Multiple Linear Regression (dataset4)",
        "MAE": mae4,
        "MSE": mse4,
        "RMSE": rmse4,
        "R2 Score": r2_4
    },
    {
        "Model": f"Polynomial Regression degree {degree} (dataset4)",
        "MAE": mae_poly,
        "MSE": mse_poly,
        "RMSE": rmse_poly,
        "R2 Score": r2_poly
    }
])

print(comparison)

# Visualize comparison
comparison.set_index("Model")[["MAE", "RMSE"]].plot(kind="bar", figsize=(10, 5))
plt.title("Regression Model Comparison (lower MAE/RMSE is better)")
plt.ylabel("Error")
plt.xticks(rotation=20, ha="right")
plt.tight_layout()
plt.show()

comparison.set_index("Model")["R2 Score"].plot(kind="bar", figsize=(10, 5))
plt.title("R² Score Comparison (higher is generally better)")
plt.ylabel("R² Score")
plt.xticks(rotation=20, ha="right")
plt.tight_layout()
plt.show()`,
      },
      {
        number: 5,
        title: "Classification using Logistic Regression, KNN, Naive Bayes, and SVM",
        language: "Python",
        code: `# AIM: Classification using Logistic Regression, KNN, Naive Bayes, and SVM.

from google.colab import drive
drive.mount('/content/drive')

# A. Import Required Libraries
# Import libraries used in this practical.
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, accuracy_score, classification_report
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.naive_bayes import GaussianNB

# B. Load the Dataset
# Load Social Network Ads dataset.
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/Social_Network_Ads.csv")

# C. Display the First Five Rows
# Display the first five records.
data.head()

# D. Check Dataset Information
# Display dataset structure and data types.
data.info()

# E. Display Descriptive Statistics
# Display summary statistics.
data.describe()

# F. Select Features and Target
# Select input features and target output.
X = data.iloc[:, 2:-1].values
Y = data.iloc[:, -1].values

# G. Split the Dataset
# Split the data into training and testing sets.
X_train, X_test, Y_train, Y_test = train_test_split(
    X, Y, test_size=0.2, random_state=0
)

# H. Check Training and Testing Shapes
# Show the shapes of the split datasets.
X_train.shape, X_test.shape, Y_train.shape, Y_test.shape


# ==============================================================================
# Logistic Regression Model
# ==============================================================================

# Create the Logistic Regression model.
lr = LogisticRegression()

# 1. Train Logistic Regression
# Train Logistic Regression on the training set.
lr.fit(X_train, Y_train)

# 2. Predict Using Logistic Regression
# Predict the classes for the test set.
y_pred = lr.predict(X_test)

# 3. Evaluate Logistic Regression Accuracy
# Display test accuracy.
lr.score(X_test, Y_test)

# 4. Confusion Matrix and Accuracy Score
# Calculate and print the confusion matrix.
cm = confusion_matrix(Y_test, y_pred)
print(cm)

# Calculate the accuracy score.
accuracy_score(Y_test, y_pred)

# 5. Visualize Logistic Regression Confusion Matrix
# Plot the confusion matrix as a heatmap.
sns.heatmap(cm, annot=True)
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.show()

# 6. Logistic Regression Classification Report
# Display the classification report.
print(classification_report(Y_test, y_pred))


# ==============================================================================
# Support Vector Machine (SVM)
# ==============================================================================

# Create the Support Vector Machine classifier.
svm = SVC()

# Train SVM on the training data.
svm.fit(X_train, Y_train)

# 1. Predict and Evaluate SVM
# Predict the classes for the test set using SVM.
y_pred_svm = svm.predict(X_test)

# Display SVM test accuracy.
print('SVM accuracy:', svm.score(X_test, Y_test))

# Calculate and print the SVM confusion matrix.
cm_svm = confusion_matrix(Y_test, y_pred_svm)
print(cm_svm)

# Visualize the SVM confusion matrix.
sns.heatmap(cm_svm, annot=True)
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.show()


# ==============================================================================
# K-Nearest Neighbors (KNN)
# ==============================================================================

# Standardize the input features for KNN.
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Create and train the KNN classifier with 5 neighbors.
knn = KNeighborsClassifier(n_neighbors=5)
knn.fit(X_train_scaled, Y_train)

# 1. Prediction and Accuracy
# Predict the classes for the test set.
y_pred_knn = knn.predict(X_test_scaled)

# Display KNN accuracy.
print("KNN accuracy:", accuracy_score(Y_test, y_pred_knn))

# 2. Confusion Matrix and Classification Report
# Calculate and display the confusion matrix.
cm_knn = confusion_matrix(Y_test, y_pred_knn)
print(cm_knn)

# Visualize the confusion matrix.
plt.figure(figsize=(5, 4))
sns.heatmap(cm_knn, annot=True, fmt="d", cmap="Blues")
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.title("KNN Confusion Matrix")
plt.show()

# Display precision, recall, and F1-score.
print(classification_report(Y_test, y_pred_knn))


# ==============================================================================
# Naive Bayes Classifier
# ==============================================================================

# Create the Gaussian Naive Bayes classifier.
nb_model = GaussianNB()

# Train the model using the training data.
nb_model.fit(X_train, Y_train)

# 1. Prediction and Accuracy
# Predict the classes for the test set.
y_pred_nb = nb_model.predict(X_test)

# Display Naive Bayes test accuracy.
print("Naive Bayes accuracy:", accuracy_score(Y_test, y_pred_nb))

# 2. Confusion Matrix and Classification Report
# Calculate and display the confusion matrix.
cm_nb = confusion_matrix(Y_test, y_pred_nb)
print(cm_nb)

# Visualize the confusion matrix using a heatmap.
plt.figure(figsize=(5, 4))
sns.heatmap(cm_nb, annot=True, fmt="d", cmap="Blues")
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.title("Naive Bayes Confusion Matrix")
plt.show()

# Display precision, recall, and F1-score.
print(classification_report(Y_test, y_pred_nb))`,
      },
      {
        number: 6,
        title: "Feature Extraction using PCA and LDA",
        language: "Python",
        code: `# AIM: Feature Extraction using PCA and LDA.

# A. Import Required Libraries
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# B. Connect Google Drive
# Mount Google Drive to access wine.csv
from google.colab import drive
drive.mount('/content/drive')

# C. Load the Dataset
# Read the wine dataset
data = pd.read_csv("/content/drive/MyDrive/ML_Dataset_Sem 1/Wine.csv")

# Display first five rows
data.head()

# D. Explore the Dataset
# Check dataset size, columns, missing values and information
print("Dataset Shape:", data.shape)
print("\\nColumns:\\n", data.columns)
print("\\nMissing Values:\\n", data.isna().sum())
data.info()

# Statistical summary of the dataset
data.describe()

# E. Select Input and Output Features
# All columns except the last one are input features
# The last column is the target/class label
X = data.iloc[:, :-1].values
y = data.iloc[:, -1].values

print("Input Shape:", X.shape)
print("Output Shape:", y.shape)

# F. Split the Dataset
# Split data into 80% training and 20% testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=0
)

print("X_train:", X_train.shape)
print("X_test:", X_test.shape)
print("y_train:", y_train.shape)
print("y_test:", y_test.shape)

# G. Feature Scaling using StandardScaler
# Standardize features; fit only on training data
ss = StandardScaler()
X_train = ss.fit_transform(X_train)
X_test = ss.transform(X_test)


# ==============================================================================
# Principal Component Analysis (PCA)
# ==============================================================================

# A. Apply PCA
# Reduce the features to 2 principal components
pca = PCA(n_components=2)

# Fit on training data and transform both sets
X_train_pca = pca.fit_transform(X_train)
X_test_pca = pca.transform(X_test)

print("PCA Training Shape:", X_train_pca.shape)
print("PCA Testing Shape:", X_test_pca.shape)

# B. Explained Variance
# Show variance retained by each principal component
print("Explained Variance Ratio:", pca.explained_variance_ratio_)
print("Total Explained Variance:", sum(pca.explained_variance_ratio_))

# C. Train Logistic Regression using PCA Features
# Train Logistic Regression on PCA-transformed training data
pca_model = LogisticRegression()
pca_model.fit(X_train_pca, y_train)

# Predict test labels and calculate accuracy
y_pred_pca = pca_model.predict(X_test_pca)
pca_accuracy = accuracy_score(y_test, y_pred_pca)
print("PCA Accuracy:", pca_accuracy)

# D. Confusion Matrix and Classification Report
# Calculate and plot the confusion matrix
cm_pca = confusion_matrix(y_test, y_pred_pca)
plt.figure(figsize=(6, 4))
sns.heatmap(cm_pca, annot=True, fmt="d", cmap="Blues")
plt.title("Confusion Matrix - PCA")
plt.xlabel("Predicted Values")
plt.ylabel("Actual Values")
plt.tight_layout()
plt.show()

# Display precision, recall and F1-score
print(classification_report(y_test, y_pred_pca))

# E. Visualize PCA Components
# Plot training samples in the two-dimensional PCA space
plt.figure(figsize=(7, 5))
for class_value in np.unique(y_train):
    plt.scatter(
        X_train_pca[y_train == class_value, 0],
        X_train_pca[y_train == class_value, 1],
        label=str(class_value)
    )
plt.title("PCA - Wine Dataset")
plt.xlabel("Principal Component 1")
plt.ylabel("Principal Component 2")
plt.legend(title="Wine Class")
plt.tight_layout()
plt.show()


# ==============================================================================
# Linear Discriminant Analysis (LDA)
# ==============================================================================

# A. Apply LDA
# Reduce the features to 2 linear discriminants
# The number of LDA components must be less than the number of classes
lda = LinearDiscriminantAnalysis(n_components=2)

# Fit on training data and transform both sets
X_train_lda = lda.fit_transform(X_train, y_train)
X_test_lda = lda.transform(X_test)

print("LDA Training Shape:", X_train_lda.shape)
print("LDA Testing Shape:", X_test_lda.shape)

# B. Train Logistic Regression using LDA Features
# Train Logistic Regression on LDA-transformed training data
lda_model = LogisticRegression()
lda_model.fit(X_train_lda, y_train)

# Predict test labels and calculate accuracy
y_pred_lda = lda_model.predict(X_test_lda)
lda_accuracy = accuracy_score(y_test, y_pred_lda)
print("LDA Accuracy:", lda_accuracy)

# C. Confusion Matrix and Classification Report
# Calculate and plot the confusion matrix
cm_lda = confusion_matrix(y_test, y_pred_lda)
plt.figure(figsize=(6, 4))
sns.heatmap(cm_lda, annot=True, fmt="d", cmap="Greens")
plt.title("Confusion Matrix - LDA")
plt.xlabel("Predicted Values")
plt.ylabel("Actual Values")
plt.tight_layout()
plt.show()

# Display precision, recall and F1-score
print(classification_report(y_test, y_pred_lda))

# D. Visualize LDA Components
# Plot training samples in the two-dimensional LDA space
plt.figure(figsize=(7, 5))
for class_value in np.unique(y_train):
    plt.scatter(
        X_train_lda[y_train == class_value, 0],
        X_train_lda[y_train == class_value, 1],
        label=str(class_value)
    )
plt.title("LDA - Wine Dataset")
plt.xlabel("Linear Discriminant 1")
plt.ylabel("Linear Discriminant 2")
plt.legend(title="Wine Class")
plt.tight_layout()
plt.show()


# ==============================================================================
# Compare PCA and LDA Performance
# ==============================================================================

# Compare the classification accuracy of both techniques
comparison = pd.DataFrame({
    "Feature Extraction Technique": ["PCA", "LDA"],
    "Accuracy": [pca_accuracy, lda_accuracy]
})
print(comparison)

# Visualize the accuracy comparison
plt.figure(figsize=(6, 4))
plt.bar(comparison["Feature Extraction Technique"], comparison["Accuracy"])
plt.title("PCA vs LDA Accuracy")
plt.xlabel("Feature Extraction Technique")
plt.ylabel("Accuracy")
plt.ylim(0, 1)
plt.tight_layout()
plt.show()`,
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

  console.log("Seeded Cheatsheet by walterhydra database successfully.");
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
