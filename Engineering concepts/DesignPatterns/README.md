# Design Patterns — C# .NET

> Owner: Shubham Kumar
> Module: Engineering Concepts | Cognizant Deepskilling

11 exercises implementing classic GoF design patterns in C# (.NET 8), each in its own folder with a `Demo.cs` entry point.

---

## Exercises

| # | Folder | Pattern | Category | Key Class / Type |
|---|--------|---------|----------|-----------------|
| 1 | `Exercise1_Singleton` | Singleton | Creational | `Logger` — single shared instance via `Lazy<T>` |
| 2 | `Exercise2_FactoryMethod` | Factory Method | Creational | `DocumentFactory` — `WordDocumentFactory`, `PdfDocumentFactory`, `ExcelDocumentFactory` |
| 3 | `Exercise3_Builder` | Builder | Creational | `Computer.Builder` — fluent builder with optional GPU / WiFi |
| 4 | `Exercise4_Adapter` | Adapter | Structural | `PayPalAdapter`, `StripeAdapter` — wrap incompatible gateway APIs behind `IPaymentProcessor` |
| 5 | `Exercise5_Decorator` | Decorator | Structural | `EmailNotifier` wrapped by `SmsNotifierDecorator`, `SlackNotifierDecorator` |
| 6 | `Exercise6_Proxy` | Proxy | Structural | `ProxyImage` — lazy-loads `RealImage` only on first `Display()` call |
| 7 | `Exercise7_Observer` | Observer | Behavioural | `StockMarket` notifies registered `IObserver` instances on price change |
| 8 | `Exercise8_Strategy` | Strategy | Behavioural | `PaymentContext` swaps `CreditCardPayment` / `PayPalPayment` at runtime |
| 9 | `Exercise9_Command` | Command | Behavioural | `RemoteControl` executes `LightOnCommand` / `LightOffCommand` |
| 10 | `Exercise10_MVC` | MVC | Architectural | `Student` (Model) · `StudentView` (View) · `StudentController` (Controller) |
| 11 | `Exercise11_DependencyInjection` | Dependency Injection | Architectural | `CustomerService` receives `ICustomerRepository` via constructor injection |

---

## How to Run

Each exercise is part of the shared `EngineeringConcepts` project. Run from the project root:

```bash
cd "Engineering concepts"
dotnet run
```

---

## Pattern Categories

| Category | Patterns Covered |
|----------|-----------------|
| Creational | Singleton, Factory Method, Builder |
| Structural | Adapter, Decorator, Proxy |
| Behavioural | Observer, Strategy, Command |
| Architectural | MVC, Dependency Injection |

---

## Tech Stack

| Technology | Version |
|------------|---------|
| C# | 12 |
| .NET | 8.0 |
