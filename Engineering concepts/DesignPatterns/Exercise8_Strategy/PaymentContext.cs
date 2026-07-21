namespace EngineeringConcepts.DesignPatterns.Exercise8_Strategy;

public class PaymentContext
{
    private IPaymentStrategy _strategy;

    public PaymentContext(IPaymentStrategy strategy) => _strategy = strategy;

    public void SetStrategy(IPaymentStrategy strategy) => _strategy = strategy;

    public void ExecutePayment(decimal amount) => _strategy.Pay(amount);
}
