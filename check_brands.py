import re

with open(r'computer-sales-service.html', 'r', encoding='utf-8', errors='ignore') as f:
    cs = f.read()
print("=== Computing Brands ===")
for m in re.finditer(r'<img[^>]+src=["\']images/(client-\d+\.png)["\'][^>]*alt=["\']([^"\']*)["\']', cs):
    print(m.group(1), '->', m.group(2))

with open(r'cctv-security-systems.html', 'r', encoding='utf-8', errors='ignore') as f:
    cctv = f.read()
print("\n=== CCTV Brands ===")
for m in re.finditer(r'<img[^>]+src=["\']images/(c-client-\d+\.png)["\'][^>]*alt=["\']([^"\']*)["\']', cctv):
    print(m.group(1), '->', m.group(2))
