# OOP Practice — C# .NET

> Owner: Shubham Kumar
> Module: Object-Oriented Programming | Cognizant Deepskilling

Demonstrates all four pillars of Object-Oriented Programming in C# (.NET 10) through a single console application.

---

## Pillars Covered

| # | Pillar | Class / Type | Concept |
|---|--------|-------------|---------|
| 1 | Encapsulation | `BankAccount` | Private fields, controlled access via methods |
| 2 | Inheritance | `Car` → `Bmw`, `ElectricCar` | Base class reuse, method overriding |
| 3 | Polymorphism | `Shape` → `Circle`, `Rectangle`, `Triangle` | Abstract class, runtime method dispatch |
| 4 | Abstraction | `IPayment` → `CreditCardPayment`, `UpiPayment`, `NetBankingPayment` | Interface-based contract |

---

## How to Run

```bash
cd oops/OOPPractice
dotnet run
```

---

## Output Preview

```
========================================
         OOP Practice — C# .NET
========================================

--- 1. Encapsulation ---
Insufficient funds. Tried to withdraw ₹10,000.00, available: ₹5,500.00

Account Statement — Shubham Kumar
  Opening balance: ₹5,000.00
  Deposited : +₹2,000.00  | Balance: ₹7,000.00
  Withdrawn : -₹1,500.00  | Balance: ₹5,500.00
  Current Balance : ₹5,500.00

--- 2. Inheritance ---
BMW X5 has started.
  Make: BMW | Model: X5 | Year: 2022 | Series: M | RC: BMW-12345
BMW X5 has stopped.
Tesla Model S silently powered on.
  Make: Tesla | Model: Model S | Year: 2023 | Battery: 100 kWh | RC: EV-99999
Tesla Model S has stopped.

--- 3. Polymorphism ---
Circle       | Area:   153.94 | Circle with radius 7
Rectangle    | Area:    24.00 | Rectangle 4x6
Triangle     | Area:    12.00 | Triangle base 3, height 8

--- 4. Abstraction ---
  Credit Card : Paid ₹1,000.00 — authorization sent to bank.
  UPI         : Paid ₹1,000.00 — transaction ID generated.
  Net Banking : Paid ₹1,000.00 — OTP verified and transferred.
```

---

## Tech Stack

| Technology | Version |
|------------|---------|
| C# | 13 |
| .NET | 10.0 |
