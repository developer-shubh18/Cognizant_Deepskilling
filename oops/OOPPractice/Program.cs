// ============================================================
//  OOP Practice — C# .NET
//  Owner  : Shubham Kumar
//  Topics : Encapsulation, Inheritance, Polymorphism, Abstraction
// ============================================================

Console.WriteLine("========================================");
Console.WriteLine("         OOP Practice — C# .NET         ");
Console.WriteLine("========================================\n");

// ── 1. ENCAPSULATION ─────────────────────────────────────────
Console.WriteLine("--- 1. Encapsulation ---");

var account = new BankAccount("Shubham Kumar", 5000);
account.Deposit(2000);
account.Withdraw(1500);
account.Withdraw(10000); // should fail
account.PrintStatement();

Console.WriteLine();

// ── 2. INHERITANCE ───────────────────────────────────────────
Console.WriteLine("--- 2. Inheritance ---");

Car myCar = new Bmw
{
    Make  = "BMW",
    Model = "X5",
    Year  = 2022,
    Series = "M"
};

myCar.Start();
((Bmw)myCar).DisplayInfo();
myCar.Stop();

Car myTesla = new ElectricCar
{
    Make    = "Tesla",
    Model   = "Model S",
    Year    = 2023,
    Battery = "100 kWh"
};

myTesla.Start();
((ElectricCar)myTesla).DisplayInfo();
myTesla.Stop();

Console.WriteLine();

// ── 3. POLYMORPHISM ──────────────────────────────────────────
Console.WriteLine("--- 3. Polymorphism ---");

List<Shape> shapes = new()
{
    new Circle(7),
    new Rectangle(4, 6),
    new Triangle(3, 8)
};

foreach (var shape in shapes)
{
    Console.WriteLine($"{shape.GetType().Name,-12} | Area: {shape.Area(),8:F2} | {shape.Describe()}");
}

Console.WriteLine();

// ── 4. ABSTRACTION ───────────────────────────────────────────
Console.WriteLine("--- 4. Abstraction ---");

List<IPayment> payments = new()
{
    new CreditCardPayment(),
    new UpiPayment(),
    new NetBankingPayment()
};

foreach (var payment in payments)
{
    payment.ProcessPayment(1000);
}

Console.WriteLine("\n========================================\n");


// ════════════════════════════════════════
//  1. ENCAPSULATION — BankAccount
// ════════════════════════════════════════
class BankAccount
{
    private readonly string _owner;
    private decimal _balance;
    private readonly List<string> _transactions = new();

    public BankAccount(string owner, decimal initialBalance)
    {
        _owner   = owner;
        _balance = initialBalance;
        _transactions.Add($"Opening balance: {initialBalance:C}");
    }

    public decimal Balance => _balance;

    public void Deposit(decimal amount)
    {
        if (amount <= 0) { Console.WriteLine("Deposit amount must be positive."); return; }
        _balance += amount;
        _transactions.Add($"Deposited : +{amount:C}  | Balance: {_balance:C}");
    }

    public void Withdraw(decimal amount)
    {
        if (amount > _balance)
        {
            Console.WriteLine($"Insufficient funds. Tried to withdraw {amount:C}, available: {_balance:C}");
            return;
        }
        _balance -= amount;
        _transactions.Add($"Withdrawn : -{amount:C}  | Balance: {_balance:C}");
    }

    public void PrintStatement()
    {
        Console.WriteLine($"\nAccount Statement — {_owner}");
        foreach (var t in _transactions) Console.WriteLine($"  {t}");
        Console.WriteLine($"  Current Balance : {_balance:C}");
    }
}


// ════════════════════════════════════════
//  2. INHERITANCE — Car hierarchy
// ════════════════════════════════════════
class Car
{
    private string _rcNumber = string.Empty;

    public string RcNumber
    {
        get => _rcNumber;
        protected set => _rcNumber = value;
    }

    public string Make  { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int    Year  { get; set; }

    public virtual void Start() => Console.WriteLine($"{Make} {Model} has started.");
    public virtual void Stop()  => Console.WriteLine($"{Make} {Model} has stopped.");
}

class Bmw : Car
{
    public string Series { get; set; } = string.Empty;

    public Bmw() => RcNumber = "BMW-12345";

    public void DisplayInfo() =>
        Console.WriteLine($"  Make: {Make} | Model: {Model} | Year: {Year} | Series: {Series} | RC: {RcNumber}");
}

class ElectricCar : Car
{
    public string Battery { get; set; } = string.Empty;

    public ElectricCar() => RcNumber = "EV-99999";

    public override void Start() => Console.WriteLine($"{Make} {Model} silently powered on.");

    public void DisplayInfo() =>
        Console.WriteLine($"  Make: {Make} | Model: {Model} | Year: {Year} | Battery: {Battery} | RC: {RcNumber}");
}


// ════════════════════════════════════════
//  3. POLYMORPHISM — Shape hierarchy
// ════════════════════════════════════════
abstract class Shape
{
    public abstract double Area();
    public abstract string Describe();
}

class Circle : Shape
{
    private readonly double _radius;
    public Circle(double radius) => _radius = radius;
    public override double Area()     => Math.PI * _radius * _radius;
    public override string Describe() => $"Circle with radius {_radius}";
}

class Rectangle : Shape
{
    private readonly double _width, _height;
    public Rectangle(double width, double height) => (_width, _height) = (width, height);
    public override double Area()     => _width * _height;
    public override string Describe() => $"Rectangle {_width}x{_height}";
}

class Triangle : Shape
{
    private readonly double _base, _height;
    public Triangle(double b, double h) => (_base, _height) = (b, h);
    public override double Area()     => 0.5 * _base * _height;
    public override string Describe() => $"Triangle base {_base}, height {_height}";
}


// ════════════════════════════════════════
//  4. ABSTRACTION — Payment interface
// ════════════════════════════════════════
interface IPayment
{
    void ProcessPayment(decimal amount);
}

class CreditCardPayment : IPayment
{
    public void ProcessPayment(decimal amount) =>
        Console.WriteLine($"  Credit Card : Paid {amount:C} — authorization sent to bank.");
}

class UpiPayment : IPayment
{
    public void ProcessPayment(decimal amount) =>
        Console.WriteLine($"  UPI         : Paid {amount:C} — transaction ID generated.");
}

class NetBankingPayment : IPayment
{
    public void ProcessPayment(decimal amount) =>
        Console.WriteLine($"  Net Banking : Paid {amount:C} — OTP verified and transferred.");
}
