namespace EngineeringConcepts.DesignPatterns.Exercise4_Adapter;

/*
 * Adapter Pattern
 * ----------------
 * Converts the interface of a class into another interface clients
 * expect. Lets classes work together that couldn't otherwise, because
 * of incompatible interfaces - here, integrating multiple third-party
 * payment gateways (each with their own method signatures) behind one
 * common PaymentProcessor interface.
 */

// Target interface that the rest of the application depends on.
public interface IPaymentProcessor
{
    void ProcessPayment(decimal amount);
}

// --- Adaptees: third-party gateways with their own, incompatible APIs ---

public class PayPalGateway
{
    public void SendPayment(double amountInDollars) =>
        Console.WriteLine($"  [PayPal] Sent payment of ${amountInDollars:F2} via PayPal API.");
}

public class StripeGateway
{
    public void Charge(int amountInCents) =>
        Console.WriteLine($"  [Stripe] Charged {amountInCents} cents via Stripe API.");
}
