namespace EngineeringConcepts.DesignPatterns.Exercise8_Strategy;

/*
 * Strategy Pattern
 * -----------------
 * Defines a family of interchangeable algorithms (here: payment
 * methods), encapsulates each one, and lets the client select which
 * one to use at runtime - without the client needing conditional logic
 * (if/else or switch) baked into it for every option.
 */

public interface IPaymentStrategy
{
    void Pay(decimal amount);
}

public class CreditCardPayment : IPaymentStrategy
{
    private readonly string _cardNumber;

    public CreditCardPayment(string cardNumber) => _cardNumber = cardNumber;

    public void Pay(decimal amount) =>
        Console.WriteLine($"  Paid {amount:C} using Credit Card ending in {_cardNumber[^4..]}.");
}

public class PayPalPayment : IPaymentStrategy
{
    private readonly string _email;

    public PayPalPayment(string email) => _email = email;

    public void Pay(decimal amount) =>
        Console.WriteLine($"  Paid {amount:C} using PayPal account {_email}.");
}
