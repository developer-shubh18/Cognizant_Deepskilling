namespace EngineeringConcepts.DesignPatterns.Exercise4_Adapter;

// --- Adapters: translate IPaymentProcessor calls to each gateway's own API ---

public class PayPalAdapter : IPaymentProcessor
{
    private readonly PayPalGateway _payPalGateway;

    public PayPalAdapter(PayPalGateway payPalGateway) => _payPalGateway = payPalGateway;

    public void ProcessPayment(decimal amount) => _payPalGateway.SendPayment((double)amount);
}

public class StripeAdapter : IPaymentProcessor
{
    private readonly StripeGateway _stripeGateway;

    public StripeAdapter(StripeGateway stripeGateway) => _stripeGateway = stripeGateway;

    public void ProcessPayment(decimal amount) => _stripeGateway.Charge((int)(amount * 100));
}
